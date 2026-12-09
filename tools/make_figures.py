from pathlib import Path
from html import escape

OUT = Path('assets/figures')

def text(x, y, s, size=14, fill='#d5e4d9', family='DM Sans, Arial, sans-serif', weight='400', anchor='start', spacing=None):
    extra = f' letter-spacing="{spacing}"' if spacing else ''
    return f'<text x="{x}" y="{y}" font-family="{family}" font-size="{size}" font-weight="{weight}" fill="{fill}" text-anchor="{anchor}"{extra}>{escape(s)}</text>'

# ---------------- UV thymine dimer ----------------
W, H = 1000, 560
svg = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" role="img" aria-labelledby="uvTitle uvDesc">',
       '<title id="uvTitle">UV damage forms a thymine dimer</title>',
       '<desc id="uvDesc">Before and after diagram. Ultraviolet light causes two adjacent thymine bases on one DNA strand to form a covalent bond, distorting the DNA helix.</desc>',
       '<defs>',
       '<linearGradient id="uvBg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0c2f28"/><stop offset="1" stop-color="#09241e"/></linearGradient>',
       '<filter id="uvGlow" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>',
       '<marker id="uvArrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="#d7ee7f"/></marker>',
       '</defs>',
       f'<rect width="{W}" height="{H}" rx="24" fill="url(#uvBg)"/>']
svg.append(text(40, 44, 'UV DAMAGE  ·  THYMINE DIMER', 12, '#9ed8b5', weight='500', spacing='2.4'))
svg.append(text(40, 80, 'Two neighbours. One extra bond.', 28, '#edf5ec', family='Georgia, serif', weight='500'))
svg.append(text(40, 106, 'Ultraviolet photons can link adjacent thymine bases on the same DNA strand.', 14, '#a9beb1'))
# legend
svg.append('<rect x="802" y="32" width="14" height="14" rx="3" fill="rgba(215,238,127,.22)" stroke="#d7ee7f"/>')
svg.append(text(824, 44, 'thymine', 12, '#d5e4d9'))
svg.append('<rect x="890" y="32" width="14" height="14" rx="3" fill="rgba(231,111,81,.22)" stroke="#e76f51"/>')
svg.append(text(912, 44, 'damage', 12, '#d5e4d9'))

def panel(x0, title, title_fill, bases, highlight=False, after=False):
    g = []
    g.append(f'<rect x="{x0}" y="130" width="430" height="330" rx="16" fill="rgba(255,255,255,.035)" stroke="rgba(255,255,255,.13)"/>')
    g.append(text(x0+20, 160, title, 12, title_fill, weight='500', spacing='2.2'))
    g.append(text(x0+20, 182, 'DNA double helix', 12, '#8ea79a'))
    # backbones
    if after:
        g.append(f'<path d="M{x0+25} 245 L{x0+95} 245 Q{x0+120} 225 {x0+145} 238 Q{x0+170} 250 {x0+195} 238 Q{x0+220} 225 {x0+245} 245 L{x0+405} 245" fill="none" stroke="#8fd3b0" stroke-width="4" stroke-linecap="round"/>')
    else:
        g.append(f'<line x1="{x0+25}" y1="245" x2="{x0+405}" y2="245" stroke="#8fd3b0" stroke-width="4" stroke-linecap="round"/>')
    g.append(f'<line x1="{x0+25}" y1="355" x2="{x0+405}" y2="355" stroke="#8fd3b0" stroke-width="4" stroke-linecap="round"/>')
    top_bases = ['A','T','T','G','C','A','T']
    bottom_bases = ['T','A','A','C','G','T','A']
    for i in range(7):
        bx = x0 + 45 + i*52
        is_tt = highlight and i in (1,2)
        top_fill = 'rgba(215,238,127,.24)' if is_tt else '#1d4539'
        top_stroke = '#d7ee7f' if is_tt else '#2e5145'
        top_text = '#d7ee7f' if is_tt else '#d5e4d9'
        g.append(f'<rect x="{bx}" y="245" width="38" height="36" rx="6" fill="{top_fill}" stroke="{top_stroke}" stroke-width="{2 if is_tt else 1}"/>')
        g.append(text(bx+19, 269, top_bases[i], 17, top_text, family='DM Mono, monospace', weight='500', anchor='middle'))
        g.append(f'<line x1="{bx+19}" y1="281" x2="{bx+19}" y2="319" stroke="#476552" stroke-width="1.5" stroke-dasharray="3 4"/>')
        g.append(f'<rect x="{bx}" y="319" width="38" height="36" rx="6" fill="#14382f" stroke="#2e5145"/>')
        g.append(text(bx+19, 343, bottom_bases[i], 17, '#9db1a4', family='DM Mono, monospace', anchor='middle'))
    # UV arrow in before panel
    if not after:
        g.append('<line x1="182" y1="192" x2="182" y2="232" stroke="#d7ee7f" stroke-width="3" marker-end="url(#uvArrow)" filter="url(#uvGlow)"/>')
        g.append(text(196, 212, 'UV photon', 12, '#d7ee7f', weight='500'))
        g.append(text(196, 228, 'absorbed by T', 10, '#9db1a4'))
    else:
        # dimer bond
        g.append('<circle cx="672" cy="263" r="20" fill="rgba(231,111,81,.22)" filter="url(#uvGlow)"/>')
        g.append('<line x1="665" y1="263" x2="679" y2="263" stroke="#e76f51" stroke-width="6" stroke-linecap="round"/>')
        g.append('<circle cx="665" cy="263" r="3.5" fill="#ffb7a2"/><circle cx="679" cy="263" r="3.5" fill="#ffb7a2"/>')
        g.append('<path d="M672 208 L672 252" stroke="#e76f51" stroke-width="1.2" stroke-dasharray="3 4" opacity=".8"/>')
        g.append(text(672, 200, 'new covalent bond', 12, '#ffc0ac', weight='500', anchor='middle'))
        g.append(text(672, 384, 'thymine dimer', 12, '#ffc0ac', weight='500', anchor='middle'))
        g.append('<path d="M672 374 L672 281" stroke="#e76f51" stroke-width="1.2" stroke-dasharray="3 4" opacity=".7"/>')
        g.append('<path d="M760 222 L724 236" stroke="#9db1a4" stroke-width="1" stroke-dasharray="2 3"/>')
        g.append(text(764, 226, 'helix distortion', 10.5, '#9db1a4'))
    return ''.join(g)

svg.append(panel(40, 'BEFORE', '#d7ee7f', None, highlight=True, after=False))
svg.append(panel(530, 'AFTER UV', '#ffc0ac', None, highlight=True, after=True))
# big arrow between panels
svg.append('<path d="M482 295 L510 295" stroke="#476552" stroke-width="2" stroke-linecap="round" marker-end="url(#uvArrow)"/>')
# footer
svg.append('<circle cx="46" cy="500" r="4" fill="#e76f51"/>')
svg.append(text(58, 504, 'Repair can be error-prone: an unrepaired dimer can lead to a mutation.', 13, '#d5e4d9', weight='500'))
svg.append(text(58, 526, 'The distortion blocks accurate copying, and repair may insert the wrong base.', 12, '#9db1a4'))
svg.append('</svg>')
(OUT/'uv-dimer.svg').write_text('\n'.join(svg))

# ---------------- Histone H4 conservation ----------------
human = 'MSGRGKGGKGLGKGGAKRHRKVLRDNIQGITKPAIRRLARRGGVKRISGLIYEETRGVLKVFLENVIRDAVTYTEHAKRKTVTAMDVVYALKRQGRTLYGFGG'
pea = 'MSGRGKGGKGLGKGGAKRHRKVLRDNIQGITKPAIRRLARRGGVKRISGLIYEETRGVLKIFLENVIRDAVTYTEHARRKTVTAMDVVYALKRQGRTLYGFGG'
seg_h, seg_p = human[54:84], pea[54:84]
rows = [('Human', seg_h, '#d7ee7f'), ('Mouse', seg_h, '#d5e4d9'), ('Cow', seg_h, '#d5e4d9'), ('Pea', seg_p, '#d5e4d9')]
W2, H2 = 1100, 430
s2 = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W2} {H2}" role="img" aria-labelledby="h4Title h4Desc">',
      '<title id="h4Title">Histone H4 conservation across species</title>',
      '<desc id="h4Desc">Alignment of histone H4 residues 55 to 84 from human, mouse, cow and pea. Human, mouse and cow are identical. Pea differs at two positions, V61I and K78R.</desc>',
      '<defs><linearGradient id="h4Bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0c2f28"/><stop offset="1" stop-color="#09241e"/></linearGradient></defs>',
      f'<rect width="{W2}" height="{H2}" rx="24" fill="url(#h4Bg)"/>']
s2.append(text(40, 44, 'HISTONE H4  ·  RESIDUES 55–84', 12, '#9ed8b5', weight='500', spacing='2.2'))
s2.append(text(40, 78, 'What evolution refuses to change.', 27, '#edf5ec', family='Georgia, serif', weight='500'))
s2.append(text(40, 102, 'The same 30-amino-acid window in four eukaryotes. Identical residues are highlighted.', 13, '#a9beb1'))
# legend
s2.append('<rect x="846" y="28" width="13" height="13" rx="3" fill="rgba(255,255,255,.08)" stroke="#476552"/>')
s2.append(text(866, 39, 'identical', 11, '#d5e4d9'))
s2.append('<rect x="946" y="28" width="13" height="13" rx="3" fill="rgba(231,111,81,.3)" stroke="#e76f51"/>')
s2.append(text(966, 39, 'changed', 11, '#d5e4d9'))
# diff columns highlight bands
diff_idx = [i for i,(a,b) in enumerate(zip(seg_h,seg_p)) if a!=b]
start_x, box_w, gap = 188, 26, 3
for i in diff_idx:
    x = start_x + i*(box_w+gap)
    s2.append(f'<rect x="{x-3}" y="118" width="{box_w+6}" height="196" rx="5" fill="rgba(231,111,81,.10)"/>')
    s2.append(text(x+box_w/2, 112, ['V61I','K78R'][diff_idx.index(i)], 9.5, '#ffc0ac', family='DM Mono, monospace', weight='500', anchor='middle'))
for r,(name, seq, name_fill) in enumerate(rows):
    y = 126 + r*48
    s2.append(text(40, y+21, name, 15, name_fill, weight='600'))
    s2.append(text(40, y+35, 'H4', 9, '#7f978a', family='DM Mono, monospace'))
    for i, aa in enumerate(seq):
        x = start_x + i*(box_w+gap)
        changed = aa != seg_h[i]
        fill = 'rgba(231,111,81,.32)' if changed else 'rgba(255,255,255,.07)'
        stroke = '#e76f51' if changed else 'rgba(255,255,255,.13)'
        color = '#ffe1d7' if changed else '#d5e4d9'
        s2.append(f'<rect x="{x}" y="{y}" width="{box_w}" height="30" rx="4" fill="{fill}" stroke="{stroke}"/>')
        s2.append(text(x+box_w/2, y+20, aa, 13, color, family='DM Mono, monospace', weight='500', anchor='middle'))
# identity summary
s2.append('<line x1="40" y1="330" x2="1060" y2="330" stroke="rgba(255,255,255,.12)"/>')
s2.append(text(40, 358, 'IDENTITY TO HUMAN', 9.5, '#9ed8b5', weight='500', spacing='2'))
summary = [('Mouse', '100%', 100), ('Cow', '100%', 100), ('Pea', '98%', 98)]
for i,(name,val,pct) in enumerate(summary):
    x = 40 + i*250
    s2.append(text(x, 382, name, 12, '#d5e4d9', weight='500'))
    s2.append(f'<rect x="{x}" y="392" width="170" height="7" rx="4" fill="rgba(255,255,255,.08)"/>')
    s2.append(f'<rect x="{x}" y="392" width="{170*pct/100}" height="7" rx="4" fill="{"#e76f51" if pct<100 else "#d7ee7f"}"/>')
    s2.append(text(x+180, 399, val, 12, '#ffc0ac' if pct<100 else '#d7ee7f', family='DM Mono, monospace', weight='500'))
s2.append(text(790, 382, '2 substitutions in 103 amino acids', 12, '#ffc0ac', weight='500'))
s2.append(text(790, 399, '= 98% identity between human and pea H4', 11, '#9db1a4'))
s2.append('</svg>')
(OUT/'histone-h4-conservation.svg').write_text('\n'.join(s2))
print('wrote uv-dimer.svg and histone-h4-conservation.svg')
