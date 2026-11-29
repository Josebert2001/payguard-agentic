"""Export PayGuard's scam playbooks and hand-reviewed examples to a JS module."""
import csv, json, sys
sys.path.insert(0, sys.argv[1] + "/src")
from seed_data import PATTERNS
pats = [{k: p[k] for k in ("title", "category", "severity", "description", "red_flags", "advice", "region")}
        for p in PATTERNS if p["category"] != "benign"]
with open(sys.argv[1] + "/data/handmade_all.csv", newline="", encoding="utf-8") as f:
    ex = [{"label": r["label"], "text": r["text"]} for r in csv.DictReader(f)]
out = ("// Generated from github.com/Josebert2001/payguard (src/seed_data.py, data/handmade_all.csv).\n"
       "// Re-run tools/export_knowledge.py instead of editing by hand.\n"
       f"export const PLAYBOOKS = {json.dumps(pats, ensure_ascii=False, indent=1)};\n\n"
       f"export const EXAMPLES = {json.dumps(ex, ensure_ascii=False, indent=1)};\n")
open(sys.argv[2], "w", encoding="utf-8").write(out)
print(len(pats), "playbooks,", len(ex), "examples")
