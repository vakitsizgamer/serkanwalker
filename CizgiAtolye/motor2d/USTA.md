# Usta katmanı (DENEME: kullanıcı onayı bekliyor, varsayılan değil)
Serkan'ın "Master Project" belgesine göre. Test: `projeler/kule` (21 Aralık 2026). Kullanıcı "kalıcı olsun" derse CLAUDE.md'ye varsayılan olarak yazılır.
Derleme: `python3 motor2d/build.py projeler/<x> set_*.js sahne.js +matter.js +usta.js` (+ = dir.js'den sonra yüklenir; + yoksa eski videolar aynen çalışır).

- **Fizik** `USTA={size,g,solids,bodies(P),kin(),holds,points,end}`: Matter.js, 240 adım/sn, deterministik. Yerçekimi, sürtünme, denge, çarpma. `kin` = karakter gövdesi/pati gibi hareketli engel.
- **Tutma** `holds:[{o,who,hand,grip:'top'|'left'|'right',reach,grab,rel,path,toss}]`: uzan → temas → kavra → taşı → bırak → doğal poz. El nesnenin önünde çizilir. `toss` atış yolu, sonraki hold yakalama.
- **Temas noktası** `points`: beşlik çakma, balon ipi gibi elin belirli dünya noktasına gitmesi.
- **Olaylar** `FZ.ev=[t,x,y,hız,a,b]`: toz efekti ve ses aynı çarpma anından üretilir (ev.json → mix).
- **Kamera** `fix:{x,z,gs}`: gs ile dikey takip (raf çekimi).
- **Duygu/beden ek**: shock, focus, mischief, deadpan; lift, recoil, windup.
- **QA** `ustaQA()`: el-nesne ayrılması, kol aşırı uzaması, iç içe geçme, zemine girme.
- Yeni set: `set_oyuncakci.js`.
