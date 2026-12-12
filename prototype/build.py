import pathlib, sys
root = pathlib.Path(__file__).parent
src = root / "src"
p1 = (src / "part1.html").read_text(encoding="utf-8")
js = (src / "part2.js").read_text(encoding="utf-8") + "\n" + (src / "part3.js").read_text(encoding="utf-8")
out = p1 + "\n<script>\n{\n" + js + "\n}\n</script>\n</body>\n</html>\n"
dist = root / "dist"
dist.mkdir(exist_ok=True)
(dist / "index.html").write_text(out, encoding="utf-8")
(dist / "app.js").write_text("{\n" + js + "\n}\n", encoding="utf-8")  # for syntax checking only
print("built", len(out.encode("utf-8")), "bytes")
