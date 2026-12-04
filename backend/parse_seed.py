import json
import subprocess
import os

cmd = 'npx tsx -e "import { translations } from \'./src/data/translations\'; console.log(JSON.stringify(translations));"'
res = subprocess.run(cmd, capture_output=True, text=True, cwd=os.getcwd(), shell=True)

if res.returncode == 0:
    data = json.loads(res.stdout.strip())
    os.makedirs('backend', exist_ok=True)
    with open('backend/seed_translations.json', 'w', encoding='utf-8') as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
    print(f"Exported seed_translations.json! Total EN: {len(data.get('en', {}))}, TA: {len(data.get('ta', {}))}")
else:
    print("Error running tsx:", res.stderr)
