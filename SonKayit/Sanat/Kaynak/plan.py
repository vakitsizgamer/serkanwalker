"""Floor plan of the -180 m level, in Unity metres (x right, z forward). Shared by the shell builder and the layout."""
W = .4  # wall thickness between the corridor and its rooms


def room(x0, x1, z0, z1, hs, apex, floor, clad=None, clad_h=0, doors=()): return dict(x0=x0, x1=x1, z0=z0, z1=z1, hs=hs, apex=apex, floor=floor, clad=clad, clad_h=clad_h, doors=list(doors))


# Doors: side, position along the wall, clear width, clear height.
ROOMS = dict(
    b1_koridor=room(-1.6, 1.6, 0, 30, 2.4, 3.05, 'beton', 'boya_yesil', 1.3, [('W', 26, 1, 2.1), ('E', 22, 1, 2.1), ('W', 15, 1, 2.1), ('E', 11, 1, 2.1), ('W', 6, 1, 2.1), ('S', 0, 1.3, 2.15)]),
    b1_uyanis=room(-8, -2, 23.5, 28.5, 2.5, 3.1, 'karo_zemin', 'karo_duvar', 1.5, [('E', 26, 1, 2.1)]),
    b1_klinik=room(2, 10, 18.5, 25.5, 2.5, 3.3, 'karo_zemin', 'karo_duvar', 1.7, [('W', 22, 1, 2.1)]),
    b1_hasan=room(-7, -2, 12.75, 17.25, 2.4, 2.9, 'musamba', 'boya_mavi', 1.2, [('E', 15, 1, 2.1)]),
    b1_vardiya=room(2, 7, 8.5, 13.5, 2.4, 2.9, 'kaucuk', 'boya_yesil', 1.3, [('W', 11, 1, 2.1)]),
    b1_yemekhane=room(-10, -2, 3, 9, 2.5, 3.2, 'musamba', 'boya_mavi', 1.2, [('E', 6, 1, 2.1)]),
    b1_asansor=room(-3, 3, -5.9, -.4, 2.7, 3.5, 'beton', None, 0, [('N', 0, 1.3, 2.15), ('S', 0, 1.7, 2.3)]))
SURFACE = dict(beton='beton', karo_zemin='fayans', musamba='linolyum', kaucuk='linolyum')
