const icons={
play:'<path d="M6 4Q6 2 8 3L21 11Q22 12 21 13L8 21Q6 22 6 20Z" fill="currentColor" stroke-width="1"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
history:'<path d="M3 11a9 9 0 1 1 2 7M3 5v6h6M12 7v5l3 2"/>',
sound:'<path d="M3 9h4l5-5v16l-5-5H3z" fill="currentColor"/><path d="M16 8q4 4 0 8M19 4q8 8 0 16"/>',
mute:'<path d="M3 9h4l5-5v16l-5-5H3z" fill="currentColor"/><path d="m16 9 6 6m0-6-6 6"/>',
gear:'<path d="M10 2h4l.8 2.6 2 .9L19 4.4l2.3 3.7-1.8 2.1v3.6l1.8 2.1-2.3 3.7-2.2-1.1-2 .9L14 22h-4l-.8-2.6-2-.9L5 19.6l-2.3-3.7 1.8-2.1v-3.6L2.7 8.1 5 4.4l2.2 1.1 2-.9z"/><circle cx="12" cy="12" r="3.5"/>',
grid:'<rect x="2" y="3" width="8" height="8" rx="2" fill="#6196ff"/><rect x="14" y="2" width="8" height="8" rx="2" transform="rotate(14 18 6)" fill="#ffb6cd"/><rect x="2" y="15" width="8" height="8" rx="2" fill="#ffcd39"/><rect x="14" y="15" width="8" height="8" rx="2" fill="#69dec8"/>',
dice:'<g transform="rotate(14 12 12)"><rect x="3" y="3" width="18" height="18" rx="4" /><path d="M8 8h.1M16 8h.1M12 12h.1M8 16h.1M16 16h.1" stroke-width="3"/></g>',
bolt:'<path d="M13 1 3 14h8l-1 9 11-14h-9Z" fill="#ffcc24"/>',
pause:'<path stroke-width="5" d="M8 5v14m8-14v14"/>',
cross:'<path d="m5 5 14 14M19 5 5 19"/>',
check:'<path d="m4 12 5 5L20 6" stroke-width="3.5"/>',
star:'<path d="m12 2 3 6.5 7 .9-5 5 1 7-6-3.5L6 21.4l1-7-5-5 7-.9z" fill="#ffcb25"/>',
again:'<path d="M21 10a9 9 0 1 0-2 8M21 4v6h-6"/>',
info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.5v.1"/>'
}
function ic(i,n=22){return '<svg aria-hidden="true" width="'+n+'" height="'+n+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">'+icons[i]+'</svg>'}
const logo='<svg viewBox="0 0 86 76" width="53" fill="#ffa0bc" stroke="#141420" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 56C-1 49 3 30 12 26Q10 13 26 12Q34 1 46 9Q60 2 68 17Q83 20 78 35C89 53 71 67 60 63Q44 78 30 64Q16 68 14 56Z"/><path d="M46 9q-7 5-5 11M12 26q3-2 7 0M29 24q3-5 8-2M56 18q6 0 7 5M37 58q6 6 12 0" fill="none"/><g stroke-width="5" fill="#fff"><circle cx="26" cy="41" r="14"/><circle cx="61" cy="41" r="14"/><path d="M40 40q3-4 7 0"/></g><path d="M29 40v4m29-4v4" stroke-width="6"/></svg>'
const draws=[
`<g transform="rotate(-13 50 50)">
<rect x="19" y="12" width="61" height="79" rx="10" fill="#5184df"/>
<rect x="19" y="7" width="61" height="77" rx="10" fill="#89c6ff"/><rect x="28" y="16" width="43" height="22" rx="4" fill="#fffdea"/><path d="M39 24v4m19-4v4m-13 1q4 4 8 0"/>
${[0,1,2,3,4,5].map(j=>'<rect x="'+(28+j%3*16)+'" y="'+(46+Math.floor(j/3)*17)+'" width="11" height="12" rx="3" fill="'+(j==5?'#ffb32b':'white')+'"/>').join('')}</g>`,
`<g transform="rotate(-16 38 42)"><rect x="9" y="13" width="49" height="65" rx="7" fill="#ff86b4"/><rect x="15" y="19" width="37" height="53" rx="4" fill="#ffbfd4"/><path d="M22 33l8-8m-8 20 18-18" stroke="#fff"/></g>
<g transform="rotate(12 60 52)"><rect x="34" y="19" width="52" height="67" rx="7" fill="#fb739a"/><rect x="34" y="15" width="52" height="65" rx="7" fill="#fff8f5"/><path d="m60 29 5 11 13 2-9 10 2 13-11-6-12 6 2-13-9-10 14-2Z" fill="#ffcf35"/><path d="M56 46v2m8-2v2"/></g>`,
`<path fill="#b391ff" d="m49 6 39 21v45L49 94 10 72V27Z"/><path d="m49 6 39 21-39 23-39-23Z" fill="#fff3bf"/><path d="m49 50 39-23v45L49 94Z" fill="#8f6ee8"/><path d="m29 17 40 22v44M68 17 29 39v44M10 49l39 23 39-23"/><path fill="#eeceff" d="M10 27l19 12v22L10 49Z"/><path fill="#ffabcc" d="m49 50 20-11v22L49 72Z"/>`,
`<g transform="rotate(12 50 50)"><rect x="39" y="4" width="22" height="11" rx="3" fill="#fff"/><path d="M45 15v8h10v-8M72 29l6-8 7 6-6 9" fill="#ff8b44"/><circle cx="50" cy="56" r="36" fill="#ff995c"/><circle cx="50" cy="56" r="28" fill="#fff9e7"/><path d="M50 56V28a28 28 0 0 1 24 42Z" fill="#ffda37" stroke="none"/><path d="M26 56h4m40 0h4M50 32v4m0 40v4M50 56l12-14" /><circle cx="50" cy="56" r="4" fill="#ff7557"/></g>`,
`<g transform="rotate(-9 50 50)"><rect x="12" y="13" width="76" height="73" rx="15" fill="#42b7a0"/><rect x="12" y="8" width="76" height="73" rx="15" fill="#ecfff7"/><rect x="21" y="17" width="25" height="24" rx="6" fill="#6ee1ba"/><rect x="54" y="17" width="25" height="24" rx="6" fill="#fff"/><rect x="21" y="49" width="25" height="24" rx="6" fill="#fff"/><rect x="54" y="49" width="25" height="24" rx="6" fill="#6ee1ba"/><path d="M29 28v3m9-3v3m24 27v3m9-3v3"/></g>`,
`<path d="M63 87C32 101 3 72 9 42 14 14 56 1 79 21Q103 44 81 53Q60 53 66 66Q74 79 63 87Z" fill="#ffcf53"/><circle cx="47" cy="64" r="9" fill="#fff9ea"/><circle cx="26" cy="49" r="8" fill="#53d8b5"/><circle cx="39" cy="28" r="8" fill="#fc7296"/><circle cx="63" cy="29" r="8" fill="#6da8ff"/><path d="M64 77Q80 53 93 39q7-6 4 4L75 83Z" fill="#c4a1ff"/><path d="m68 70 10 7-5 8-12-9Z" fill="white"/><path d="M63 77q-9-1-11 9l-6 6q25 4 26-8Z" fill="#ff79a3"/>`
]
function art(i){return '<svg class="art" aria-hidden="true" viewBox="-2 -2 105 105" fill="none" stroke="#161522" stroke-linejoin="round" stroke-linecap="round" stroke-width="3.4">'+draws[i]+'</svg>'}
const tokens=[
'<path d="M31 18C0 5 7 47 19 53q7 4 13 0 11 5 17-5C63 21 50 11 31 18Z" fill="#ff6678"/><path d="M32 18Q32 9 26 5"/><path d="M32 16Q36 0 50 7Q47 17 32 16Z" fill="#73dba1"/><path d="M18 33q0-5 4-7" stroke="white"/>',
'<path d="m32 5 8 17 18 2-13 13 3 19-16-9-17 9 4-19L5 24l19-2Z" fill="#ffdb44"/><path d="M27 29v5m10-5v5"/>',
'<path d="M18 27q-11-2-11-12T24 5l8 14L42 5Q57 3 57 15T46 27" fill="#ff7688"/><path d="M11 23h42v33H11Z" fill="#a68bff"/><path d="M6 20h52v12H6Z" fill="#d9c2ff"/><path fill="#ffe36a" d="M26 20h12v36H26Z"/>',
'<path d="M16 31Q7 35 6 49l15-4m27-14q9 4 10 18l-15-4" fill="#ff8060"/><path d="M32 4Q9 17 20 48h24Q55 17 32 4Z" fill="#70bcff"/><circle cx="32" cy="26" r="7" fill="#fff"/><path d="M25 48l7 12 7-12Z" fill="#ffc341"/>',
'<path d="M34 6A26 26 0 1 0 58 36Q27 43 34 6Z" fill="#ffce3b"/><path d="M45 9q0 9-8 10 8 2 8 10 2-8 10-10-8-1-10-10Z" fill="#ffe273"/>',
'<path d="M53 25 14 48l23 12Z" fill="#f3b46e"/><circle cx="21" cy="31" r="13" fill="#ff8eaf"/><circle cx="45" cy="31" r="13" fill="#8ceace"/><circle cx="32" cy="18" r="14" fill="#fee174"/>',
'<path fill="#ff7798" d="M32 19C7-10-10 26 32 55 75 25 54-10 32 19Z"/><path d="M15 25q-1-6 5-6" stroke="white"/>',
'<path fill="#62d8ca" d="M8 30Q9 6 32 6T56 30V56L44 47 32 56 20 47 8 56Z"/><path d="M23 25v7m18-7v7" stroke-width="6"/>',
'<path fill="#86c4ff" d="M6 25 17 10h30l11 15-26 30Z"/><path d="M6 25h52M23 25l9-15 9 15-9 30Z" fill="#ccf6ff"/>',
'<path d="M15 9A17 17 0 1 0 32 40 17 17 0 1 0 49 9Z" fill="#fdab5e"/><path d="M24 9q1 19 8 30 8-11 8-30" fill="#fff3cb"/><path d="M32 41v14m-5 0h10"/>',
'<path fill="#c7a7fa" d="M17 23Q4 2 20 6l12 11L44 6Q60 2 47 23 66 36 49 51 32 64 14 51-2 36 17 23Z"/><path d="M23 34v5m18-5v5m-12 6h6"/>',
'<path fill="#ff854f" d="M39 4 9 36h19l-4 24 31-36H36Z"/>'
].map(t=>'<svg class="token" viewBox="0 0 64 64" fill="none" stroke="#171722" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+t+'</svg>')
