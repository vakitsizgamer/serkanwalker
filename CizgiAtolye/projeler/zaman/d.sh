X=/tmp/claude-0/s/604283408182/scratchpad
bash b.sh; node -e "const s=require('fs').readFileSync('index.html','utf8');require('fs').writeFileSync('$X/x.js',s.slice(s.lastIndexOf('<script>')+8,s.lastIndexOf('</script>')))"; node --check $X/x.js 2>&1 | cut -c1-900 | head -8
