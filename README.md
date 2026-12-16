# projekt-dummy

A **Ládaderbi – Ügyféltér projekt** pipeline-jának kísérleti projekt-repója (MVP: 0. és 1. fázis).
Egy pici, böngészőben futó Express webalkalmazás (**Üdvözlő lap** a felületen, kéréskezelő JSON API a háttérben), amelyen a pipeline lánca élőben kipróbálható:
Slack `/igeny` → GitHub issue + `repository_dispatch` → gépi spec-kapu → felderítő ügynök (Cursor CLI)
→ jóváhagyáskérés Slacken → Slack-gomb → `repository_dispatch` → következő lépés.
Ha a pipeline bevált, ennek a helyére az éles projekt-repó kerül; a `.pipeline/` mappa és a vékony hívók átvihetők.

## Indítás

```bash
npm ci        # függőségek (Express 5, supertest)
npm start     # http://localhost:3000 – a kezdőképernyő az Üdvözlő lap
npm test      # összes teszt
```

A rétegek, az API és a bővítés lépései: [`ARCHITECTURE.md`](ARCHITECTURE.md).

## Felépítés

| Útvonal | Mi ez |
|---|---|
| `src/` | Express alkalmazás rétegekben: `app.js`, `server.js`, `routes/`, `services/`, `store/` |
| `public/` | Böngészős felület: csak az Üdvözlő lap (kezdőképernyő) |
| `test/keresek.test.js` | Logikai és HTTP-tesztek (`node:test` + `supertest`) |
| `ARCHITECTURE.md` | Fejlesztői és ügynöki útmutató: rétegek, API, új végpont és felületi funkció hozzáadása |
| `.github/workflows/ci.yml` | `npm ci` + `npm test` PR-on, merge queue-ban (`merge_group`) és a fő ágon |
| `.github/workflows/pipeline-igeny.yml` | Vékony hívó: `igeny_beerkezett` → `ladaderbi-pipeline/igeny-beerkezett.yml@v0.5.3` |
| `.github/workflows/pipeline-jovahagyas.yml` | Vékony hívó: `jovahagyas_megerkezett` → `ladaderbi-pipeline/jovahagyas-megerkezett.yml@v0.5.3` |
| `.github/workflows/pipeline-iranyito.yml` | Ütemezett hívó (15 percenként) → `ladaderbi-pipeline/iranyito.yml@v0.5.3` |
| `.github/workflows/pipeline-elonezet.yml` | Vékony hívó: push a fő ágra (az `igenyek/**` kivételével), `elonezet_inditas` vagy kézi indítás → `ladaderbi-pipeline/elonezet.yml@v0.5.3` (előnézet, smoke teszt, átvétel kérése) |
| `.github/workflows/pipeline-kiadas.yml` | Vékony hívó: napi ütemezés, `kiadas_inditas` / `kiadas_inditasa` vagy kézi indítás → `ladaderbi-pipeline/kiadas.yml@v0.5.3` (éles kiadás) |
| `.github/workflows/pipeline-visszaallitas.yml` | Vékony hívó: `visszaallitas_inditas` vagy kézi indítás → `ladaderbi-pipeline/visszaallitas.yml@v0.5.3` (az éles változat visszaállítása) |
| `.pipeline/spec-kapu.sh` | Gépi spec-kapu: kötelező szakaszok, elfogadási feltételek, kitöltetlen helyek, ügyféladat-minták |
| `.pipeline/model-routing.yml` | Modellszintek (Cursor CLI), szerepenkénti korlátok, felminősítés, eszkaláció |
| `.pipeline/meres.yml` | Az AI-költség BECSLÉSE (USD / futásperc modellszintenként) a mérési sorokhoz (pipeline v0.5.2-től); mért költség csak a `CURSOR_ADMIN_API_KEY` titokkal |
| `.pipeline/alkotmany-kivonat.md` | A nyolc rangsorolt elv és a működési alapszabályok (minden ügynök promptjának eleje) |
| `.pipeline/agents/felderito.md` | A felderítő ügynök szabályfájlja (1. fázis) |
| `.pipeline/agents/fejleszto.md` | A fejlesztő ügynök szabályfájlja (2. fázis: `src/`, `public/`, `test/`, `npm test`, `lada/i<szám>/fejlesztes.md`) |
| `igenyek/I-01.md` | Mintaigény (átmegy a spec-kapun) |
| `scripts/create-labels.sh` | Az összes `allapot:*` és `var:*` label létrehozása |
| `scripts/beallit-org.sh` | Az `ladaderbi-ugyfelter-sandbox` cseréje a kísérleti szervezet nevére |

## Beállítás a kísérleti szervezetben

1. `./scripts/beallit-org.sh <szervezet>` (mindkét repóban), majd commit és push. A `ladaderbi-pipeline` repón annotált verziótag: `git tag -a vX.Y.Z -m "vX.Y.Z" && git push origin vX.Y.Z` (a hívók jelenleg a `v0.5.3`-at használják).
2. `./scripts/create-labels.sh <szervezet>/projekt-dummy`
3. Repó-secretek: `CURSOR_API_KEY` (a kísérletben saját Cursor-fiók kulcsa; céges fiókra váltáskor csak ezt kell cserélni), `SLACK_BOT_TOKEN`.
4. Repó-változók: `SLACK_CSATORNA` (C… azonosító, ahol a bot tag), `JOVAHAGYO_ALAP` (U… vagy C… azonosító), opcionálisan `JOVAHAGYO_SPEC`, `JOVAHAGYO_ATNEZES`, `PIPELINE_VESZFEK` (`true` = minden áll), `EMLEKEZTETO_ORA` (alap: 4), `HATARIDO_ORA` (alap: 24). AI-mérés (v0.5.2): `MERES_OLVASOK` – vesszővel elválasztott U… azonosítók vagy C… csatorna; csak ők kérhetik le a mérést (Slack `/meres`, pult, Claude `igeny_merese`); hiányzó vagy üres változónál senki. A mérési kommentek az issue-kon a repó olvasói számára továbbra is láthatók.
5. Settings → Actions → General: „Read and write permissions” a `GITHUB_TOKEN`-nek és „Allow GitHub Actions to create and approve pull requests” (a 2. fázis PR-t nyit); a `ladaderbi-pipeline` repóban „Accessible from repositories in the organization” (Access).
6. Ruleset a fő ágra: közvetlen push tiltva, kötelező `ci / npm test`, merge queue.

## Próba a Slack-bot nélkül (kézi dispatch)

A jóváhagyáskérő üzenethez a `SLACK_BOT_TOKEN` ekkor is kell; csak a bot (Socket Mode) indítása marad el.

```bash
R=<szervezet>/projekt-dummy
# 1) issue a mintaigényhez (a bot is így hozza létre)
n=$(gh issue create --repo "$R" --title "I-01 állapotszámláló" \
      --body 'Igényfájl: `igenyek/I-01.md`' --label allapot:beadva | grep -oE '[0-9]+$')
# 2) a pipeline indítása (a Slack-bot is pontosan ezt küldi)
gh api "repos/$R/dispatches" -f event_type=igeny_beerkezett \
  -f "client_payload[igeny][szam]=$n" -f 'client_payload[igeny][fajl]=igenyek/I-01.md'
# 3) jóváhagyás kézzel (a Slack-gomb helyett); az SHA a "Jóváhagyás kérve" kommentben van
gh api "repos/$R/dispatches" -f event_type=jovahagyas_megerkezett \
  -f "client_payload[jovahagyas][igeny]=$n" -f 'client_payload[jovahagyas][lepes]=spec' \
  -f 'client_payload[jovahagyas][eredmeny]=elfogad' -f 'client_payload[jovahagyas][artifact_sha]=<sha>'
```

Helyi ellenőrzés: `npm ci && npm test` és `.pipeline/spec-kapu.sh igenyek/I-01.md`.

## Előnézet és éles (pipeline v0.4)

- **Előnézet (tesztkörnyezet):** a `ladaderbi-ugyfelter-elonezet` Worker mindig a `main` legfrissebb commitját mutatja, felül „ELŐNÉZET (tesztkörnyezet)” sávval. Minden beolvasztás után smoke teszt fut (`.pipeline/smoke.yml`), majd az igény átvételre (visszatesztre) vár.
- **Éles:** a `ladaderbi-ugyfelter-demo` Worker kizárólag az `eles` git címkén lévő, átvett és kiadott változatot mutatja (előző: `eles-elozo`). Kiadás naponta 07:30-kor (Budapest), vagy azonnal (`/kiadas azonnal`, az átvétel-kártya gombja, illetve Actions → `pipeline-kiadas`). Visszaállítás: `/kiadas visszaallit [sha]` vagy Actions → `pipeline-visszaallitas`.
- Mindkét Worker `/health` végpontja megadja a kiszolgált commit SHA-t (`kornyezet`: `elonezet` / `eles`).
