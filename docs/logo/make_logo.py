"""Seshat logo: a seven-pointed star drawn as one continuous woven line (hypotrochoid R=7, r=2).

Writes the SVG mark (transparent background) to this folder. PNG versions: node render.js
"""
import math, os

HERE = os.path.dirname(os.path.abspath(__file__))
STOPS = [(0, "#ffc247"), (0.5, "#f0566f"), (1, "#4f5df5")]


def hypo(R, r, d):
    return lambda t: ((R - r) * math.cos(t) + d * math.cos((R - r) / r * t),
                      (R - r) * math.sin(t) - d * math.sin((R - r) / r * t))


def sample(f, T, n):
    pts = [f(T * i / n) for i in range(n)]
    m = max(math.hypot(x, y) for x, y in pts)
    c, s = math.cos(-math.pi / 2), math.sin(-math.pi / 2)
    return [(100 + (x * c - y * s) / m * 78, 100 + (x * s + y * c) / m * 78) for x, y in pts]


def intersect(p1, p2, p3, p4):
    d = (p2[0] - p1[0]) * (p4[1] - p3[1]) - (p2[1] - p1[1]) * (p4[0] - p3[0])
    if abs(d) < 1e-12:
        return None
    ua = ((p3[0] - p1[0]) * (p4[1] - p3[1]) - (p3[1] - p1[1]) * (p4[0] - p3[0])) / d
    ub = ((p3[0] - p1[0]) * (p2[1] - p1[1]) - (p3[1] - p1[1]) * (p2[0] - p1[0])) / d
    if 0 <= ua < 1 and 0 <= ub < 1:
        return ua, ub


def mark_svg(size=512, w=11, n=1400):
    pts = sample(hypo(7, 2, 1.55), 4 * math.pi, n)
    N = len(pts)
    xs = []
    for i in range(N):
        for j in range(i + 2, N):
            if i == 0 and j == N - 1:
                continue
            r = intersect(pts[i], pts[(i + 1) % N], pts[j], pts[(j + 1) % N])
            if r:
                xs.append((i + r[0], j + r[1]))
    # walk along the line: crossings alternate over / under
    events = sorted([(x[0], k) for k, x in enumerate(xs)] + [(x[1], k) for k, x in enumerate(xs)])
    over, flag = {}, True
    for pos, k in events:
        over.setdefault(k, flag)
        flag = not flag

    def seg(pos, half):
        i0 = int(pos)
        return "M" + " L".join(f"{pts[(i0 + t) % N][0]:.2f},{pts[(i0 + t) % N][1]:.2f}" for t in range(-half, half + 1))

    full = "M" + " L".join(f"{x:.2f},{y:.2f}" for x, y in pts) + "Z"
    tops = [seg(a if over[k] else b, 17) for k, (a, b) in enumerate(xs)]
    cuts = "".join(f'<path d="{seg(a if over[k] else b, 14)}" stroke="#000" stroke-width="{w * 1.9}"/>'
                   for k, (a, b) in enumerate(xs))
    stops = "".join(f'<stop offset="{o}" stop-color="{c}"/>' for o, c in STOPS)
    stroke = f'fill="none" stroke="url(#g)" stroke-width="{w}"'
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="{size}" height="{size}">'
            f'<defs><linearGradient id="g" gradientUnits="userSpaceOnUse" x1="35" y1="30" x2="165" y2="170">{stops}</linearGradient>'
            f'<mask id="m" maskUnits="userSpaceOnUse" x="0" y="0" width="200" height="200">'
            f'<rect width="200" height="200" fill="#fff"/><g fill="none">{cuts}</g></mask></defs>'
            f'<path d="{full}" {stroke} stroke-linejoin="round" mask="url(#m)"/>'
            + "".join(f'<path d="{t}" {stroke}/>' for t in tops) + "</svg>")


if __name__ == "__main__":
    with open(os.path.join(HERE, "seshat-mark.svg"), "w") as f:
        f.write(mark_svg())
    print("seshat-mark.svg written")
