#!/usr/bin/env bash
# Az összes allapot:*, var:*, tipus:*, kockazat:*, kiadas:* és forras:* label létrehozása (vagy frissítése) a repón, egy paranccsal.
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
label "allapot:spec-elfogadva"    "0E8A16" "A spec elfogadva"
label "allapot:visszadobva"       "B60205" "A jóváhagyó visszadobta; a folyamat áll"
label "allapot:emberhez"          "D93F0B" "Hiba, lejárt határidő vagy megváltozott tárgy: ember nézze meg"
label "allapot:stop"              "000000" "STOP: minden futás áll ezen az igényen"
# Későbbi fázisok állapotai (most még nem használt, de előre létrehozva)
label "allapot:tesztek"           "BFD4F2" "2. fázis: tesztek készülnek"
label "allapot:fejlesztes"        "BFD4F2" "2. fázis: a fejlesztő ügynök dolgozik"
label "allapot:atnezes"           "BFD4F2" "3. fázis: PR-kapuk és átnézés"
label "allapot:kesz"              "0E8A16" "Kész (v0.4-től az éles kiadás után: allapot:eles)"

# Várakozó jóváhagyások: a Slack-bot az első kattintásnál törli (dupla kattintás szűrése)
label "var:spec"                  "F9D0C4" "Spec jóváhagyására vár"
label "var:atnezes"               "F9D0C4" "Átnézés jóváhagyására vár"
label "var:atvetel"               "F9D0C4" "Átvételre vár"
label "var:kiadas"                "F9D0C4" "Kiadás elrendelésére vár"
label "var:kerdes"                "F9D0C4" "v0.3: strukturált kérdés megválaszolására vár"
label "allapot:kerdesre-var"      "FBCA04" "v0.3: a felderítő kérdést tett fel; a válaszig a folyamat áll"

# v0.3: belépési út, kockázat, kiadási mód, forrás
label "tipus:uj-funkcio"          "A2EEEF" "Belépési út: új funkció (alapértelmezés, spec-jóváhagyással)"
label "tipus:hiba"                "D73A4A" "Belépési út: hibajavítás (gyorsítósáv, ha nem védett és az injekció-kapu tiszta)"
label "kockazat:vedett"           "B60205" "A gépi kapu védett területet talált: kézi mérnöki átnézés, nincs automatikus merge"
label "kiadas:azonnali"           "5319E7" "Azonnali élesítést kér (címke nélkül: napi kiadás)"
label "forras:slack"              "EDEDED" "Bemenet forrása: Slack"
label "forras:pult"               "EDEDED" "Bemenet forrása: Ládaderbi pult (webes felület)"
label "forras:claude"             "EDEDED" "Bemenet forrása: Claude-csatlakozó (a pulton át)"
label "forras:tesztnaplo"         "EDEDED" "Bemenet forrása: közös tesztnapló"
label "forras:jira"               "EDEDED" "Bemenet forrása: Jira"
label "forras:github"             "EDEDED" "Bemenet forrása: GitHub"

# v0.4: kiadási lánc (előnézet → átvétel → kiadás)
label "allapot:elonezeten"        "C2E0C6" "v0.4: beolvasztva a fő ágra, előnézet és smoke teszt fut"
label "allapot:atvetelre-var"     "FBCA04" "v0.4: az előnézet kész, átvételre (visszatesztre) vár"
label "allapot:kiadasra-var"      "0E8A16" "v0.4: átvéve, a következő (napi vagy azonnali) kiadásra vár"
label "allapot:atvetel-visszadobva" "B60205" "v0.4: az átvételt visszadobták; a kiadás blokkolva"
label "allapot:eles"              "0E8A16" "v0.4: élesítve (a jegy lezárva)"
label "kiadas:blokkolt"           "B60205" "v0.4: minden éles kiadás áll, amíg javítás vagy revert rendezi (/kiadas felold #N)"

echo "Kész: a pipeline összes címkéje létrehozva."
