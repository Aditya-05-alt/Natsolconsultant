import json
from pathlib import Path

manifest = json.loads(Path("client-logos/manifest.json").read_text(encoding="utf-8"))
lines = ["  clients: ["]
for item in manifest:
    logo = "/" + item["logo"].replace("\\", "/")
    name = item["name"].replace("\\", "\\\\").replace('"', '\\"')
    lines.append(f'    {{ name: "{name}", logo: "{logo}" }},')
lines.append("  ],")
Path("_clients_snippet.txt").write_text("\n".join(lines) + "\n", encoding="utf-8")
print(f"wrote {len(manifest)} clients")
