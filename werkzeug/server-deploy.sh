#!/usr/bin/env bash
# Stellt den Worker „blasenblitz“ mit D1-Datenbank „blasenblitz“ und der Route blasenblitz.wellapps.app/* bereit.
# Braucht Zugriff auf die Cloudflare-API (in der Claude-Sitzung kommt der Schlüssel automatisch über den Proxy;
# sonst: export CF_TOKEN=… mit Rechten für Workers, D1 und Routen der Zone wellapps.app).
# Fasst plattform-production und dessen Routen nicht an. Mehrfach aufrufen ist ungefährlich.
set -euo pipefail
cd "$(dirname "$0")/.."
API=https://api.cloudflare.com/client/v4
AUTH=(); [ -n "${CF_TOKEN:-}" ] && AUTH=(-H "Authorization: Bearer $CF_TOKEN")
cf() { curl -sS "${AUTH[@]}" "$@"; }
py() { python3 -c "import sys,json; d=json.load(sys.stdin); $1"; }

ACC=$(cf "$API/accounts" | py "print(d['result'][0]['id'])")
ZONE=$(cf "$API/zones?name=wellapps.app" | py "print(d['result'][0]['id'])")

# 1) Datenbank anlegen (falls nötig) und Tabelle einrichten
DB=$(cf "$API/accounts/$ACC/d1/database?name=blasenblitz" | py "r=[x for x in d['result'] if x['name']=='blasenblitz']; print(r[0]['uuid'] if r else '')")
if [ -z "$DB" ]; then
  DB=$(cf -X POST "$API/accounts/$ACC/d1/database" -H "content-type: application/json" -d '{"name":"blasenblitz"}' | py "print(d['result']['uuid'])")
  echo "Datenbank angelegt: $DB"
fi
python3 -c "import json,sys; print(json.dumps({'sql': open('server/schema.sql').read()}))" \
  | cf -X POST "$API/accounts/$ACC/d1/database/$DB/query" -H "content-type: application/json" --data-binary @- | py "print('Tabelle:', 'ok' if d['success'] else d['errors'])"

# 2) Worker hochladen (ES-Modul mit D1-Bindung DB)
META=$(python3 -c "import json; print(json.dumps({'main_module':'worker.js','compatibility_date':'2025-01-01','bindings':[{'type':'d1','name':'DB','id':'$DB'}]}))")
cf -X PUT "$API/accounts/$ACC/workers/scripts/blasenblitz" \
  -F "metadata=$META;type=application/json" -F "worker.js=@server/worker.js;type=application/javascript+module" \
  | py "print('Worker:', 'ok' if d['success'] else d['errors'])"

# 3) Route blasenblitz.wellapps.app/* (genauer als *.wellapps.app/*, darum gewinnt sie)
HAS=$(cf "$API/zones/$ZONE/workers/routes" | py "print(any(r['pattern']=='blasenblitz.wellapps.app/*' for r in d['result']))")
if [ "$HAS" != "True" ]; then
  cf -X POST "$API/zones/$ZONE/workers/routes" -H "content-type: application/json" \
    -d '{"pattern":"blasenblitz.wellapps.app/*","script":"blasenblitz"}' | py "print('Route:', 'ok' if d['success'] else d['errors'])"
else echo "Route: schon da"; fi
