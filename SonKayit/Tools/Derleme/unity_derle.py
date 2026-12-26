#!/usr/bin/env python3
"""Compiles the project's assembly definitions against real Unity assemblies, without running the Editor.

This proves the C# is valid for the pinned Unity version. It does not prove that scenes, imports or runtime behaviour work.

Usage: unity_derle.py --unity <Editor/Data> --dotnet <dotnet> --cache <folder> [--android]

--android compiles the player branches of the code (UNITY_ANDROID, no UNITY_EDITOR) as a development build. It still
references the Editor's engine modules, so it is not a replacement for a real Android build.
Packages listed in Packages/manifest.json are taken from the Editor's built-in packages or downloaded from packages.unity.com.
"""
import argparse, concurrent.futures as cf, json, os, pathlib, re, shutil, struct, subprocess, sys, tarfile, urllib.request

ap = argparse.ArgumentParser()
ap.add_argument('--unity', required=True); ap.add_argument('--dotnet', required=True); ap.add_argument('--cache', required=True)
ap.add_argument('--android', action='store_true', help='compile player code with Android defines instead of the Editor')
a = ap.parse_args()
ROOT = pathlib.Path(__file__).resolve().parents[2]
DATA, CACHE = pathlib.Path(a.unity), pathlib.Path(a.cache); CACHE.mkdir(parents=True, exist_ok=True)
VERSION = re.search(r'm_EditorVersion: (\S+)', (ROOT / 'ProjectSettings/ProjectVersion.txt').read_text()).group(1)
EDITOR = not a.android
OUT = CACHE / ('android' if a.android else 'editor'); OUT.mkdir(exist_ok=True)
CSC = next(pathlib.Path(shutil.which(a.dotnet) or a.dotnet).resolve().parent.glob('sdk/*/Roslyn/bincore/csc.dll'))


def num(v): return tuple(int(x) for x in re.findall(r'\d+', v.split('-')[0])[:3])


def fetch(name, version):
    built = DATA / 'Resources/PackageManager/BuiltInPackages' / name
    if (built / 'package.json').exists(): return built
    target = CACHE / 'packages' / f'{name}@{version}'
    if not (target / 'package.json').exists():
        meta = json.load(urllib.request.urlopen(f'https://packages.unity.com/{name}', timeout=60))
        tgz = CACHE / f'{name}.tgz'
        urllib.request.urlretrieve(meta['versions'][version]['dist']['tarball'], tgz)
        target.mkdir(parents=True, exist_ok=True)
        with tarfile.open(tgz) as t:
            for m in t.getmembers():
                if m.isfile() and m.name.startswith('package/'):
                    m.name = m.name[len('package/'):]; t.extract(m, target, filter='data')
        tgz.unlink()
    return target


packages, queue = {}, list(json.loads((ROOT / 'Packages/manifest.json').read_text())['dependencies'].items())
while queue:
    n, v = queue.pop()
    if n in packages and num(packages[n][0]) >= num(v): continue
    p = fetch(n, v); info = json.loads((p / 'package.json').read_text(encoding='utf-8-sig'))
    packages[n] = (info['version'], p); queue += list(info.get('dependencies', {}).items())

def managed(f):
    """True if the PE file has a CLR header. Native plugins must not be passed to the compiler."""
    b = f.read_bytes()[:1024]
    if b[:2] != b'MZ': return False
    pe = struct.unpack_from('<I', b, 60)[0]
    if pe + 256 > len(b): return False
    opt = pe + 24
    directory = opt + (96 if struct.unpack_from('<H', b, opt)[0] == 0x10b else 112) + 14 * 8
    return struct.unpack_from('<I', b, directory)[0] != 0


asmdefs, dlls, explicit = {}, {}, set()
for base in [p for _, p in packages.values()] + [ROOT / 'Assets']:
    for f in base.rglob('*.asmdef'):
        if any(part.endswith('~') for part in f.parts): continue
        d = json.loads(f.read_text(encoding='utf-8-sig')); asmdefs[d['name']] = (d, f)
    for f in base.rglob('*.dll'):
        if any(part.endswith('~') or part.startswith('.') for part in f.parts) or not managed(f): continue
        meta = pathlib.Path(str(f) + '.meta')
        if meta.exists() and 'isExplicitlyReferenced: 1' in meta.read_text(errors='ignore'): explicit.add(f.name)
        dlls.setdefault(f.name, f)
guids = {}
for name, (d, f) in asmdefs.items():
    m = pathlib.Path(str(f) + '.meta')
    if m.exists():
        g = re.search(r'guid: (\w+)', m.read_text(errors='ignore'))
        if g: guids['GUID:' + g.group(1)] = name

MAJOR, MINOR = VERSION.split('.')[0], VERSION.split('.')[1]
DEFINES = [f'UNITY_{MAJOR}', f'UNITY_{MAJOR}_{MINOR}', 'UNITY_2017_1_OR_NEWER', 'ENABLE_INPUT_SYSTEM', 'ENABLE_MONO', 'NET_STANDARD_2_1', 'NET_STANDARD', 'NETSTANDARD', 'NETSTANDARD2_1',
           'ENABLE_UNITYWEBREQUEST', 'ENABLE_AUDIO', 'ENABLE_PHYSICS', 'CSHARP_7_3_OR_NEWER', 'UNITY_64', 'UNITY_INCLUDE_TESTS', 'ENABLE_VR', 'ENABLE_UIELEMENTS', 'UNITY_ASSERTIONS', 'ENABLE_UNITY_COLLECTIONS_CHECKS', 'DEBUG', 'ENABLE_PROFILER', 'TRACE', 'ENABLE_BURST_AOT']
for y in range(2017, 2024): DEFINES += [f'UNITY_{y}_{i}_OR_NEWER' for i in range(1, 5)]
DEFINES += [f'UNITY_6000_{i}_OR_NEWER' for i in range(0, int(MINOR) + 1)]
DEFINES += ['UNITY_EDITOR', 'UNITY_EDITOR_64', 'UNITY_EDITOR_WIN', 'UNITY_STANDALONE', 'UNITY_STANDALONE_WIN'] if EDITOR else ['UNITY_ANDROID', 'ENABLE_IL2CPP']

FRAMEWORK = [DATA / 'NetStandard/ref/2.1.0/netstandard.dll'] + sorted((DATA / 'NetStandard/compat/2.1.0/shims').rglob('*.dll')) + sorted((DATA / 'NetStandard/Extensions').rglob('*.dll') if (DATA / 'NetStandard/Extensions').exists() else [])
ENGINE = sorted((DATA / 'Managed/UnityEngine').glob('*.dll'))
if not EDITOR: ENGINE = [e for e in ENGINE if not e.name.startswith('UnityEditor')]


def satisfied(expr, version):
    if not expr: return True
    v = num(version)
    m = re.match(r'([\[(])([^,\])]*),?([^\])]*)([\])])', expr)
    if not m: return v >= num(expr)
    lo, hi = m.group(2), m.group(3)
    if lo and not (v >= num(lo) if m.group(1) == '[' else v > num(lo)): return False
    if hi and not (v <= num(hi) if m.group(4) == ']' else v < num(hi)): return False
    return bool(hi) or ',' in expr or v == num(lo)


UI_CHAIN = {'UnityEngine.UI', 'Unity.InternalAPIEngineBridge.004', 'UnityEditor.UI', 'UnityEditor.UI.Analytics'}


def refs(d):
    r = [guids.get(x, x) for x in d.get('references', [])]
    # Unity adds the uGUI assemblies to every assembly definition for backward compatibility.
    if 'UnityEngine.UI' in asmdefs and d['name'] not in UI_CHAIN and not d.get('noEngineReferences'): r += ['UnityEngine.UI'] + (['UnityEditor.UI'] if EDITOR else [])
    return r


def usable(d):
    inc, exc = d.get('includePlatforms', []), d.get('excludePlatforms', [])
    here = 'Editor' if EDITOR else 'Android'
    return (not inc or here in inc) and here not in exc


built = {}
def compile_asm(name):
    d, f = asmdefs[name]; out = OUT / f'{name}.dll'; local = str(f).startswith(str(ROOT))
    defines = list(DEFINES)
    for v in d.get('versionDefines', []):
        ver = VERSION if v['name'] == 'Unity' else packages.get(v['name'], (None,))[0]
        if ver and satisfied(v['expression'], ver): defines.append(v['define'])
    for c in d.get('defineConstraints', []):
        if any(x.strip() in defines or x.strip().startswith('!') and x.strip()[1:] not in defines for x in c.split('||')): continue
        return name, 'skipped', ''
    if not local and out.exists(): return name, 'cached', ''
    nested = [x.parent for x in f.parent.rglob('*.asm*') if x.suffix in ('.asmdef', '.asmref') and x.parent != f.parent]
    src = [s for s in f.parent.rglob('*.cs') if not any(p.endswith('~') for p in s.parts) and not any(n in s.parents for n in nested)]
    if not src: return name, 'empty', ''
    if 'Tests' in name and not local: return name, 'skipped', ''
    r = list(FRAMEWORK) + ([] if d.get('noEngineReferences') else ENGINE)
    r += [OUT / f'{x}.dll' for x in refs(d) if (OUT / f'{x}.dll').exists()]
    names = d.get('precompiledReferences', []) if d.get('overrideReferences') else [n for n in dlls if n not in explicit and not n.startswith('nunit')]
    r += [dlls[n] for n in names if n in dlls and not (n == 'Newtonsoft.Json.dll' and 'AOT' in str(dlls[n]))]
    rsp = OUT / f'{name}.rsp'
    lines = ['-target:library', '-langversion:9.0', '-nostdlib+', '-nologo', '-deterministic', '-optimize-', '-warn:3', '-nowarn:0169,0649,1701,1702', f'-out:"{out}"', '-define:' + ';'.join(defines)]
    if d.get('allowUnsafeCode'): lines.append('-unsafe+')
    if not local: lines.append('-warn:0')
    rsp.write_text('\n'.join(lines + [f'-r:"{x}"' for x in dict.fromkeys(r)] + [f'"{s}"' for s in src]), encoding='utf8')
    p = subprocess.run([a.dotnet, str(CSC), '-shared', '-noconfig', f'@{rsp}'], capture_output=True, text=True)
    return name, 'ok' if p.returncode == 0 else 'FAILED', p.stdout if local or p.returncode else ''


wanted = [n for n, (d, f) in asmdefs.items() if str(f).startswith(str(ROOT)) and usable(d)]
order = {}
def depth(n, seen=()):
    if n not in asmdefs or n in seen or not usable(asmdefs[n][0]): return -1
    if n not in order: order[n] = 0; order[n] = 1 + max([depth(r, seen + (n,)) for r in refs(asmdefs[n][0])] + [-1])
    return order[n]
for n in wanted: depth(n)
failed = False
with cf.ThreadPoolExecutor(max_workers=max(2, os.cpu_count() - 1)) as pool:
    for level in range(max(order.values()) + 1):
        for name, state, log in pool.map(compile_asm, [n for n, l in order.items() if l == level]):
            if state in ('FAILED',) or name in wanted: print(f'{state:8} {name}')
            if log.strip(): print('\n'.join(l.replace(str(ROOT) + '/', '') for l in log.strip().splitlines()[:60]))
            failed |= state == 'FAILED' and name in wanted
print(('HATA' if failed else 'TAMAM'), f'Unity {VERSION}', 'Android oynatıcı' if a.android else 'Editör', f'{len(wanted)} derleme')
sys.exit(failed)
