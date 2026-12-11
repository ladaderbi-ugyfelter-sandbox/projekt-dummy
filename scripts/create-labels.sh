#!/usr/bin/env bash
# Az összes allapot:* és var:* label létrehozása (vagy frissítése) a repón, egy paranccsal.
# Használat: ./scripts/create-labels.sh [szervezet/repo]   (alapértelmezés: az aktuális könyvtár repója)
# Előfeltétel: gh CLI, bejelentkezve, írási joggal a repóra.
set -euo pipefail
repo_args=()
[ -n "${1:-}" ] && repo_args=(--repo "$1")

label() {  # név szín leírás
  gh label create "$1" --color "$2" --description "$3" --force ${repo_args[@]+"${repo_args[@]}"}
}

# Állapotok: az igény állapotának egyetlen forrása; egy issue-n mindig pontosan egy allapot:* van
label "allapot:beadva"            "C5DEF5" "Az igény beérkezett Slackről"
label "allapot:felderites"        "1D76DB" "Spec-kapu rendben, a felderítő ügynök dolgozik"
label "allapot:jovahagyasra-var"  "FBCA04" "Jóváhagyás kérve Slacken; válaszig a folyamat áll"
label "allapot:spec-elfogadva"    "0E8A16" "A spec elfogadva (2. fázis: tesztelő ügynök)"
label "allapot:visszadobva"       "B60205" "A jóváhagyó visszadobta; a folyamat áll"
label "allapot:emberhez"          "D93F0B" "Hiba, lejárt határidő vagy megváltozott tárgy: ember nézze meg"
label "allapot:stop"              "000000" "STOP: minden futás áll ezen az igényen"
# Későbbi fázisok állapotai (most még nem használt, de előre létrehozva)
label "allapot:tesztek"           "BFD4F2" "2. fázis: tesztek készülnek"
label "allapot:fejlesztes"        "BFD4F2" "2. fázis: fejlesztés folyik"
label "allapot:atnezes"           "BFD4F2" "3. fázis: PR-kapuk és átnézés"
label "allapot:kesz"              "0E8A16" "Beolvasztva"

# Várakozó jóváhagyások: a Slack-bot az első kattintásnál törli (dupla kattintás szűrése)
label "var:spec"                  "F9D0C4" "Spec jóváhagyására vár"
label "var:atnezes"               "F9D0C4" "Átnézés jóváhagyására vár"
label "var:atvetel"               "F9D0C4" "Átvételre vár"
label "var:kiadas"                "F9D0C4" "Kiadás elrendelésére vár"

echo "Kész: az allapot:* és var:* labelek létrehozva."
