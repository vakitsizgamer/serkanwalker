BODY='M200 128 C 292 128, 322 208, 322 276 C 322 348, 272 382, 200 382 C 128 382, 78 348, 78 276 C 78 208, 108 128, 200 128 Z'
def defs():
    return '''<linearGradient id="DfurG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD966"/><stop offset="1" stop-color="#FFB82E"/></linearGradient>
<radialGradient id="DshadeG" cx=".35" cy=".3" r=".85"><stop offset=".55" stop-color="#E9892A" stop-opacity="0"/><stop offset="1" stop-color="#E9892A" stop-opacity=".55"/></radialGradient>
<linearGradient id="DcollG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E5505F"/><stop offset="1" stop-color="#A9283A"/></linearGradient>
<radialGradient id="DgoldG" cx=".35" cy=".35" r=".7"><stop offset="0" stop-color="#FFF3A0"/><stop offset="1" stop-color="#E0A31E"/></radialGradient>
<clipPath id="DbClip"><path d="'''+BODY+'''"/></clipPath>
<clipPath id="DeClip0"><ellipse cx="160" cy="232" rx="31" ry="37"/></clipPath><clipPath id="DeClip1"><ellipse cx="240" cy="232" rx="31" ry="37"/></clipPath>'''
def eye(i,cx):
    return f'''<g id="Dew{i}"><ellipse cx="{cx}" cy="232" rx="31" ry="37" fill="#FFFFFF"/><g clip-path="url(#DeClip{i})"><g id="Dpup{i}"><circle cx="{cx}" cy="236" r="18" fill="#1B1B1F"/><circle cx="{cx+7}" cy="228" r="6.5" fill="#FFFFFF"/><circle cx="{cx-5}" cy="244" r="3" fill="#FFFFFF"/><g id="Dgl{i}"><circle cx="{cx-8}" cy="229" r="3.5" fill="#FFFFFF"/><circle cx="{cx+9}" cy="243" r="2.5" fill="#FFFFFF"/></g></g><path id="Dwet{i}" d="M{cx-26} 254 Q{cx} 272 {cx+26} 254 L{cx+30} 272 L{cx-30} 272 Z" fill="#8FDBFF" opacity=".55"/><path id="Dlid{i}" fill="#FFC74A" stroke="#1B1B1F" stroke-width="7"/></g><ellipse cx="{cx}" cy="232" rx="31" ry="37" fill="none" stroke="#1B1B1F" stroke-width="9"/></g>
<path id="Deh{i}" d="M{cx-26} 240 Q{cx} 206 {cx+26} 240" fill="none" stroke="#1B1B1F" stroke-width="10" stroke-linecap="round"/>
<path id="Dec{i}" d="M{cx-26} 236 Q{cx} 256 {cx+26} 236" fill="none" stroke="#1B1B1F" stroke-width="10" stroke-linecap="round"/>
<path id="Dheart{i}" transform="translate({cx} 234)" d="M0 26 C -44 -4, -30 -40, 0 -18 C 30 -40, 44 -4, 0 26 Z" fill="#FF3B6B" stroke="#1B1B1F" stroke-width="7" stroke-linejoin="round"/>
<path id="Dbrow{i}" d="M{cx-20} 186 Q{cx} 178 {cx+20} 186" fill="none" stroke="#9A5A1E" stroke-width="9" stroke-linecap="round"/>'''
def rig():
    return f'''<g id="dog">
<g id="Dtail"><path d="M296 300 C 336 298, 352 266, 352 232 C 352 206, 372 196, 382 214 C 396 240, 386 300, 350 326 C 334 338, 312 342, 300 336 Z" fill="url(#DfurG)" stroke="#1B1B1F" stroke-width="9" stroke-linejoin="round"/><path d="M370 206 C 384 214, 388 236, 384 252 C 374 246, 366 226, 364 212 Z" fill="#FFF1C9"/></g>
<ellipse cx="130" cy="372" rx="36" ry="18" fill="#F2A63A" stroke="#1B1B1F" stroke-width="8"/><ellipse cx="270" cy="372" rx="36" ry="18" fill="#F2A63A" stroke="#1B1B1F" stroke-width="8"/>
<g id="Dbody">
<path d="{BODY}" fill="url(#DfurG)"/><path d="{BODY}" fill="url(#DshadeG)"/>
<path id="Dtint" d="{BODY}" fill="#FF2A2A" opacity="0"/>
<ellipse cx="150" cy="176" rx="34" ry="15" fill="#FFFFFF" opacity=".55" transform="rotate(-30 150 176)"/>
<path d="{BODY}" fill="none" stroke="#1B1B1F" stroke-width="11"/>
<path id="Dcurl" d="M188 132 C 176 98, 206 84, 214 104 C 220 120, 202 124, 200 112" fill="none" stroke="#1B1B1F" stroke-width="10" stroke-linecap="round"/>
<g id="DearL"><path d="M118 160 C 84 160, 58 200, 62 252 C 64 278, 90 286, 104 266 C 120 240, 128 196, 132 170 Z" fill="#E9892A" stroke="#1B1B1F" stroke-width="9" stroke-linejoin="round"/><path d="M110 182 C 90 196, 80 228, 84 254 C 96 250, 108 220, 114 190 Z" fill="#FF9EB0" opacity=".8"/></g>
<g id="DearR"><path d="M282 160 C 316 160, 342 200, 338 252 C 336 278, 310 286, 296 266 C 280 240, 272 196, 268 170 Z" fill="#E9892A" stroke="#1B1B1F" stroke-width="9" stroke-linejoin="round"/><path d="M290 182 C 310 196, 320 228, 316 254 C 304 250, 292 220, 286 190 Z" fill="#FF9EB0" opacity=".8"/></g>
<ellipse id="Dmuz" cx="200" cy="288" rx="44" ry="30" fill="#FFF1C9"/>
<circle id="DchkL" cx="126" cy="280" r="15" fill="#FF8FA8" opacity=".55"/><circle id="DchkR" cx="274" cy="280" r="15" fill="#FF8FA8" opacity=".55"/>
{eye(0,160)}{eye(1,240)}
<g id="Dnose"><path d="M188 270 Q200 262 212 270 Q208 284 200 286 Q192 284 188 270 Z" fill="#3A2A2A" stroke="#1B1B1F" stroke-width="5" stroke-linejoin="round"/><ellipse cx="196" cy="270" rx="4" ry="2.5" fill="#FFFFFF" opacity=".8"/></g>
<g id="Dmouth">
<path id="Dm_w" d="M182 290 Q191 300 200 290 Q209 300 218 290" fill="none" stroke="#1B1B1F" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
<g id="Dm_open"><path d="M178 288 Q200 330 222 288 Z" fill="#8E2B3A" stroke="#1B1B1F" stroke-width="7" stroke-linejoin="round"/><path d="M190 302 Q200 324 212 302 Q201 312 190 302 Z" fill="#FF7FA0"/></g>
<g id="Dm_pant"><path d="M178 288 Q200 322 222 288 Z" fill="#8E2B3A" stroke="#1B1B1F" stroke-width="7" stroke-linejoin="round"/><path id="Dtongue" d="M190 300 L210 300 L210 330 Q200 344 190 330 Z" fill="#FF7FA0" stroke="#1B1B1F" stroke-width="6" stroke-linejoin="round"/><line x1="200" y1="306" x2="200" y2="328" stroke="#E0557A" stroke-width="3"/></g>
<ellipse id="Dm_O" cx="200" cy="302" rx="12" ry="16" fill="#8E2B3A" stroke="#1B1B1F" stroke-width="7"/>
<path id="Dm_sad" d="M184 304 Q200 290 216 304" fill="none" stroke="#1B1B1F" stroke-width="7" stroke-linecap="round"/>
<path id="Dm_wavy" d="M180 300 Q186 292 192 300 Q198 308 204 300 Q210 292 216 300" fill="none" stroke="#1B1B1F" stroke-width="6" stroke-linecap="round"/>
<g id="Dm_growl"><path d="M176 292 L224 292 Q222 314 200 316 Q178 314 176 292 Z" fill="#FFFFFF" stroke="#1B1B1F" stroke-width="7" stroke-linejoin="round"/><path d="M178 302 L222 302 M188 293 L188 314 M200 293 L200 316 M212 293 L212 314" stroke="#1B1B1F" stroke-width="3.5"/></g>
<g id="Dm_sleep"><path d="M188 294 Q200 300 212 294" fill="none" stroke="#1B1B1F" stroke-width="7" stroke-linecap="round"/><circle id="Dbubble" cx="222" cy="300" r="8" fill="#DFF5FF" stroke="#1B1B1F" stroke-width="3" opacity=".9"/></g>
</g>
<g clip-path="url(#DbClip)"><path d="M60 318 Q200 366 340 318 L340 330 Q200 378 60 330 Z" fill="#B8641E" opacity=".18"/><path d="M60 300 Q200 348 340 300 L340 320 Q200 368 60 320 Z" fill="url(#DcollG)"/><path d="M60 300 Q200 348 340 300" fill="none" stroke="#1B1B1F" stroke-width="6"/><path d="M60 320 Q200 368 340 320" fill="none" stroke="#1B1B1F" stroke-width="6"/><path d="M60 305 Q200 353 340 305" fill="none" stroke="#FF8A94" stroke-width="3" opacity=".8"/><path d="M60 312 Q200 360 340 312" fill="none" stroke="#FFD0D4" stroke-width="2" stroke-dasharray="7 6" opacity=".9"/></g>
<path d="M164 352 Q200 368 236 352 L230 374 Q216 366 208 380 Q200 368 192 380 Q184 366 170 374 Z" fill="#FFF1C9" clip-path="url(#DbClip)"/>
<g id="Dtag"><circle cx="200" cy="349" r="6" fill="none" stroke="#1B1B1F" stroke-width="5"/><path d="M200 376 C 184 366, 182 356, 190 353 C 195 351, 199 354, 200 357 C 201 354, 205 351, 210 353 C 218 356, 216 366, 200 376 Z" fill="url(#DgoldG)" stroke="#1B1B1F" stroke-width="4.5" stroke-linejoin="round"/><circle cx="193" cy="358" r="2.5" fill="#FFFFFF" opacity=".85"/></g>
</g>
<g id="DpawL"><ellipse cx="148" cy="384" rx="27" ry="14" fill="#FFC23C" stroke="#1B1B1F" stroke-width="8"/><path d="M142 378 L142 388 M154 378 L154 388" stroke="#1B1B1F" stroke-width="4" stroke-linecap="round"/></g>
<g id="DpawR"><ellipse cx="252" cy="384" rx="27" ry="14" fill="#FFC23C" stroke="#1B1B1F" stroke-width="8"/><path d="M246 378 L246 388 M258 378 L258 388" stroke="#1B1B1F" stroke-width="4" stroke-linecap="round"/></g>
</g>'''
