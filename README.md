<div align="center">

# Land Record Time Machine

### One rulebook for using Assam's land records, proven by a first governed service

**ICH Policy Hackathon 2027 · Problem Statement 2: _Land Records as Public Rails_**<br>
Government of Assam · Revenue & Disaster Management Department · Directorate of Land Records & Surveys

**Team Beyond Just Programming** · Track A (policy foundation) + Track B (first service)

### 🔗 Live prototype: [rehanscripts.github.io/ich-policy](https://rehanscripts.github.io/ich-policy/)

[![Live demo](https://img.shields.io/badge/Live_demo-rehanscripts.github.io%2Fich--policy-1b4f8a?style=for-the-badge)](https://rehanscripts.github.io/ich-policy/)

![Problem Statement 2](https://img.shields.io/badge/Problem_Statement-2-14212e)
![Tracks](https://img.shields.io/badge/Tracks-A_%2B_B-14212e)
![Languages](https://img.shields.io/badge/UI-English_%C2%B7_Assamese_%C2%B7_Bengali-0a7650)
![Data](https://img.shields.io/badge/Data-100%25_synthetic-8a5000)
![Dependencies](https://img.shields.io/badge/Runtime_dependencies-none-556170)
![Tests](https://img.shields.io/badge/UI_checks-desktop_%C2%B7_phone_%C2%B7_dark-556170)

<br>

<img src="docs/screenshots/walkthrough.gif" alt="Walkthrough of the prototype: the problem, four requesters, eight access rules, consent, the Time Machine, the access log, the tribal-belt safeguard and the pilot measures" width="900">

<sub>A 30-second pass through all eight scenes. Every village, parcel, person, order and API key shown is synthetic. Nothing here is a certified record.</sub>

</div>

---

> **Our proposal in one line.** The Revenue & Disaster Management Department should issue a short **Landhub Access Order**, one set of rules for every outside builder, and prove it within six months by running the **Land Record Time Machine** as its first governed service in two circles. From month one, resurvey teams record every old-to-new dag link with its evidence.
>
> **Try it:** https://rehanscripts.github.io/ich-policy/ (no login, no install, works on a phone)

---

## Contents

- [Why this matters now](#why-this-matters-now)
- [What we propose](#what-we-propose)
  - [Track A: the Landhub Access Order](#track-a-the-landhub-access-order-eight-rules)
  - [Track B: the Land Record Time Machine](#track-b-the-land-record-time-machine)
- [Problem statement → where to see it](#problem-statement--where-to-see-it)
- [Guided tour of the prototype](#guided-tour-of-the-prototype)
- [How the Time Machine works](#how-the-time-machine-works)
- [Architecture](#architecture)
- [Measuring success: the six measures](#measuring-success-the-departments-six-measures)
- [The six-month pilot](#the-six-month-pilot)
- [What we leave out, and the trade-offs](#what-we-deliberately-leave-out-and-the-trade-offs)
- [Run, build and test](#run-build-and-test)
- [Repository structure](#repository-structure)
- [Limitations of this prototype](#limitations-of-this-prototype)
- [References](#references)

---

## Why this matters now

Assam's **present** land record is largely digital: ILRMS holds about **83 lakh parcels and 3 crore pattadars**, Dharitree runs in 26 districts, and NIC Assam operates **Landhub** as an API gateway [[1]](#ref1)[[2]](#ref2). Two gaps remain.

| Root cause | What happens today |
|---|---|
| **1. No rules for outside builders** | We found no published access terms, consent model, fees, liability split or sandbox for Landhub. Banks, fintechs, legal-tech firms and citizen apps visit offices, scrape portals or seek one-off deals. |
| **2. The past is not linked to the present** | Old Jamabandi, Chitha and mutation orders sit in scanned Assamese and Bengali registers. Old and new dag numbers are not linked. Circle Offices, District Commissioners, courts and banks wait days or weeks while staff trace a parcel by hand. |

**Who it hurts.** In the March 2026 SLBC Assam agenda, banks list land records and mortgage creation among causes of loan delay, and they met only **53% of the ₹28,001 crore agriculture credit target** [[3]](#ref3). About **86% of Assam's holdings are small or marginal** [[4]](#ref4); these are the borrowers any reform must reach.

**Why now.** **Mission Basundhara 4 starts on 25 December 2026** with the first resurvey in over six decades: about 18,000 villages over four years, renumbering many dags [[5]](#ref5). In Andhra Pradesh, old and new numbers left mismatched by an earlier resurvey were stalling Nellore farmers' loans in October 2026 [[6]](#ref6). If the old-to-new link is not captured *during* the resurvey, it will have to be reconstructed by hand afterwards.

<details>
<summary><b>What has been tried, and why it falls short</b></summary>

| Intervention | What it did | Gap |
|---|---|---|
| **Mission Basundhara, Assam (2021)** | Moved land services online | Missed its target to resurvey all 18,789 cadastral villages by Dec 2023 [[5]](#ref5)[[19]](#ref19) |
| **Webland, Andhra Pradesh** | 61 banks, PACS and cooperative banks check records and mark loan charges online; 28.53 lakh loans by 2016; turnaround from ~1 month to ~10 days [[7]](#ref7) | Lenders only; no published terms, consent, fees or history |
| **RBI Unified Lending Interface** | Consent-based credit rails | Scaled slowly, partly because of weak state land records; DoLR and RBI Innovation Hub began exploring a land-record link in July 2026 [[8]](#ref8) |
| **Vahan bulk-data policy** | Sold vehicle registration data in bulk | Scrapped in 2020 on privacy grounds [[9]](#ref9), the lesson behind our Rule 7 |
| **Dharani, Telangana** | Digitised old records | No easy correction route [[10]](#ref10), the lesson behind our Gap/Contradiction labels |

</details>

---

## What we propose

### Track A: the Landhub Access Order (eight rules)

One set of terms for **every** outside builder, including any Government-backed app. Statutory, tribunal and court routes are preserved under their own legal authority. All terms are subject to legal vetting.

| # | Rule | What it says | Why |
|:-:|---|---|---|
| 1 | **Who may connect** | Security audit, DPDP compliance declaration, and an exit test in a sandbox built on the Department's synthetic village | No untested service touches live records |
| 2 | **Purpose and fields** | Read-only, API only; scraping barred. Each key tied to one declared purpose (credit, due diligence or citizen service). One field matrix, public vs restricted, for every channel | No DPDP exemption is assumed for public records |
| 3 | **Consent** | For restricted fields the pattadar consents to a stated purpose, field list and expiry, **in an app or at a CSC with a printed receipt**, and withdraws the same ways. Consent Managers join once registered under the DPDP Rules, 2025 [[11]](#ref11) | Many smallholders lack smartphones |
| 4 | **Joint pattas** | A lender sees *that* co-holders exist, not *who*. Details released on that co-holder's own consent, or via an assisted Circle Office route where statute and the field matrix permit | One sharer cannot consent for another, but a loan must not stall indefinitely |
| 5 | **Fees** | **Free:** public parcel view, own record, statutory users, and loan checks where the patta (or its area per recorded co-holder) is **≤ 2 ha**. Other commercial queries pay a per-query fee | The information is public; uptime, security and audit cost money (cf. Estonia's fee ladder [[12]](#ref12)) |
| 6 | **Who answers if a record is wrong** | State: statutory correction only, no title guarantee, published period to route discrepancy notices. Builder: altered outputs, stripped warnings, stale data. Lender: its own credit decision | Each risk sits with the party that controls it (cf. HM Land Registry [[13]](#ref13)) |
| 7 | **Profiling, audit, penalties** | No owner-name search, no bulk download, purpose-based rate limits, signed audit logs; **pattadars see who accessed their record**. Graduated penalties with appeal | The Vahan lesson |
| 8 | **Protected tribal belts and blocks** | Parcels under Chapter X, ALRR 1886 carry a caution in Assamese, Bengali and English **without ruling on legality**. Defined misuse patterns alert DLRS and the District Commissioner; land cases go to the District Land Tribunal [[16]](#ref16)[[20]](#ref20) | Target misuse, not every lawful query |

### Track B: the Land Record Time Machine

For a chosen parcel and date, the service rebuilds the **Jamabandi and Chitha entries and the village map as they then stood**, and lists every later event with order number and date.

- **Many-to-many dag lineage**: splits and merges, not a one-to-one lookup table.
- **Every link cites its evidence** and says whether it is *established* or only *possible*.
- **Two dates on every fact** (effective and recorded, after ISO 19152 LADM [[14]](#ref14)), so corrections never overwrite history and the service can answer both *"what did the record say on 1 Jan 2005?"* and *"what did the Department know on that date?"*.
- **Every view is labelled "not a certified record"** and classed:

| Class | Rule | What the user sees |
|---|---|---|
| 🟢 **Source-linked** | Every link cites a register entry, order or crosswalk entry, and areas reconcile | Full chain with order numbers and dates |
| 🟠 **Gap** | A document is missing, or a link rests only on a map overlay | The missing document is **named**. Pilot lenders fall back to Circle Office verification rather than rejecting |
| 🔴 **Contradiction** | Two sources disagree | Both shown side by side and sent to the Circle Officer. **The software never chooses** |

**Building the Time Machine is the test of Track A.** A bank asking for the 2005 view of a 6 ha patta held by two co-holders in a tribal block pays the commercial fee, needs the pattadar's consent, sees co-holders masked, and gets the Chapter X caution. A District Land Tribunal gets the same view free. The pattadar sees both requests in their access log. The prototype runs exactly this case.

---

## Problem statement → where to see it

Every scope item in Problem Statement 2, mapped to the rule that answers it and the scene that demonstrates it.

| PS2 asks for | Our answer | Where in the prototype |
|---|---|---|
| Liability when a lender relies on a wrong record | Rule 6 split: State / builder / lender | **Eight rules** → rule 6 card |
| Fees that keep free information free | Rule 5: free ≤ 2 ha per co-holder, statutory and own-record; commercial per-query otherwise | **Eight rules** → switch Patta 12 ↔ Patta 63 |
| Admission, audit, penalties | Rules 1 and 7; sandbox on a synthetic village | **Eight rules**, **Access log** |
| Consent taken, recorded and withdrawn under DPDP Rules 2025 | Rule 3: app or CSC, printed receipt, withdrawal stops access | **Consent** → approve, then withdraw, then retry the bank (`403 consent_withdrawn`) |
| Safeguards against profiling | Rule 7: no name search, no bulk, rate limits, hash-chained log visible to the pattadar | **Access log** → tamper, then verify |
| Safeguards for tribal belts and blocks | Rule 8: trilingual caution, pattern alerts to DLRS + DC | **Tribal-belt safeguard** → lawful query vs suspicious pattern |
| Benefit to small and marginal holders, with a test | Free tier; measure A3 (free-route share, days to sanction) | **Who asks** → Patta 63; **What it proves** |
| Rebuild record and map on a past date, with order numbers | Bitemporal facts, cited documents, village map per date | **Time Machine** → date slider |
| Dag renumbering, gaps, contradictions, reliability | Many-to-many lineage; Source-linked / Gap / Contradiction | **Time Machine** → New Dag 42 and New Dag 43 |
| How the service is offered under Track A | Same gateway, same eight rules | **Eight rules** → compare all four requesters |
| Local-language display | English, Assamese, Bengali | Language switch, top right |
| Views marked "not certified"; no Government branding | Label on every view; no Government marks | Everywhere |
| Out of scope: Sixth Schedule areas | Excluded | **What it proves** → "What we leave out" |

---

## Guided tour of the prototype

**[▶ Open the live prototype](https://rehanscripts.github.io/ich-policy/)**. No login, no install. Use **Next** at the bottom or the tabs at the top. Each scene is deep-linkable:
`#problem` · `#who` · `#gateway` · `#consent` · `#time` · `#log` · `#safeguard` · `#proves`

| # | Scene | What it demonstrates | Try this |
|:-:|---|---|---|
| 1 | **The problem** | The synthetic village S-1 before and after resurvey | Click *Show the links* |
| 2 | **Who asks** | One parcel, four requesters: bank, fintech, District Land Tribunal, pattadar | Switch between Patta 12 (6 ha, tribal block) and Patta 63 (0.9 ha) |
| 3 | **Eight rules** | The same request run through all eight rules, with the exact response that requester gets | *Compare all four* |
| 4 | **Consent** | App consent and no-smartphone CSC consent with a printed receipt | Approve → *Demo Bank A asks again* → withdraw → ask again |
| 5 | **Time Machine** | Record and map on any date; lineage graph; chain of events; source documents | New Dag 42 (red), New Dag 43 (amber), then 1 Jan 2005 + *As the Department knew it then* |
| 6 | **Access log** | Every read lands in a SHA-256 hash-chained log the pattadar can see | *Tamper*, then *Verify the chain* |
| 7 | **Tribal-belt safeguard** | A lawful query raises nothing; a pattern of 5 flagged parcels from one key alerts DLRS and the DC | *Run a lawful query*, then *Run a suspicious pattern* |
| 8 | **What it proves** | Each of the Department's six measures: how the pilot measures it and what the demo showed | Read the *You saw* rows |

### Screenshots

<table>
<tr>
<td width="50%"><img src="docs/screenshots/01-problem.png" alt="Scene 1: the problem, with the synthetic village map"><br><sub><b>1 · The problem.</b> Synthetic village S-1; hatched plots lie in a protected tribal block.</sub></td>
<td width="50%"><img src="docs/screenshots/02-requesters.png" alt="Scene 2: four requesters and the read-only API call"><br><sub><b>2 · Who asks.</b> Every request is a read-only API call bound to one key and one purpose.</sub></td>
</tr>
</table>

<p align="center">
<img src="docs/screenshots/06-time-machine-contradiction.png" alt="The Time Machine showing New Dag 42 as a Contradiction, with lineage graph and chain of events" width="900"><br>
<sub><b>5 · Time Machine.</b> New Dag 42 after resurvey: the crosswalk carries Patta 88, a 2009 mutation order names Patta 91. Both are shown, and the Circle Officer decides.</sub>
</p>

<details>
<summary><b>More screenshots (eight rules, consent, bitemporal view, Assamese, access log, safeguard, measures)</b></summary>
<br>

**3 · Eight rules.** Demo Bank A asks for Patta 12 as on 1 Jan 2005: admitted, consent needed, co-holders masked, commercial fee (6 ha ÷ 2 co-holders = 3 ha each, above 2 ha), Chapter X caution.

<img src="docs/screenshots/03-eight-rules-gateway.png" alt="Eight rules evaluated for a bank request" width="900">

**4 · Consent in the app.** After approval, the bank's retry returns restricted fields; the co-holder stays masked.

<img src="docs/screenshots/04-consent-app.png" alt="Consent in the pattadar app" width="900">

**4b · Consent at a CSC, no smartphone needed.** The operator records the choice and prints a receipt.

<img src="docs/screenshots/05-consent-csc-receipt.png" alt="CSC operator screen with printed consent receipt" width="900">

**5b · Bitemporal view.** Dag 310 on 1 Jan 2005 is *Source-linked as the record stood* (after the 2012 correction), but a *Contradiction as the Department knew it then* (0.6 ha in the Jamabandi vs 0.5 ha in the partition order).

<img src="docs/screenshots/07-time-machine-bitemporal.png" alt="Time Machine on 1 Jan 2005 in 'as the Department knew it then' mode" width="900">

**5c · Assamese.** Records, labels, consent, receipts and the access log render in Assamese and Bengali, including native numerals.

<img src="docs/screenshots/08-time-machine-assamese.png" alt="Time Machine in Assamese" width="900">

**6 · Access log, tampered.** Changing one entry breaks the hash chain from that entry onwards.

<img src="docs/screenshots/09-access-log-tamper.png" alt="Access log with a tampered entry detected" width="900">

**7 · Tribal-belt safeguard.** Five flagged parcels from one key, out of declared purpose, alert DLRS and the District Commissioner. The Tribunal is not alerted: it decides only cases filed before it.

<img src="docs/screenshots/10-tribal-belt-safeguard.png" alt="Tribal-belt safeguard alert" width="900">

**8 · What it proves.** The six measures, each with method, month-6 target and what the demo showed.

<img src="docs/screenshots/11-pilot-measures.png" alt="Pilot measures A1 to B3" width="900">

</details>

---

## How the Time Machine works

### 1. Bitemporal facts

Every fact about a dag is stored with **two time ranges**: when it was true on the ground (*effective*) and when the Department recorded it (*recorded*). Nothing is overwritten; a correction supersedes a fact's recorded range.

```js
// [dag, attribute, value, effective from, effective to, recorded, superseded, source]
['310','area',0.6,'2004-06-15',RS,'2004-09-01','2012-08-01','J-2004'],   // as first entered
['310','area',0.5,'2004-06-15',RS,'2004-09-01',null,        'P-17/2004'], // per the partition order
['310','area',0.5,'2004-06-15',RS,'2012-08-01',null,        'C-8/2012'],  // correction, back-dated
```

Two query modes fall out of this:

| Mode | Question it answers | Dag 310 on 1 Jan 2005 |
|---|---|---|
| **As the record stood** | What do we now know was true on that date? | 0.5 ha · 🟢 Source-linked |
| **As the Department knew it then** | What did the record say on that date, before later corrections? | 0.6 ha vs 0.5 ha · 🔴 Contradiction |

This distinction matters in disputes, in District Land Tribunal cases, and in checks of transfers after a tribal belt was notified.

### 2. Many-to-many dag lineage

A simple old-to-new lookup cannot show that New Dag 41 comes from two old dags, or that old Dag 120 fed two later dags. Each link stores its evidence and whether it is established or only possible:

```mermaid
flowchart LR
    subgraph Y1996["1996 record"]
        A120["Dag 120<br/>Patta 45 · 1.2 ha"]
        A121["Dag 121<br/>Patta 45 · 0.4 ha"]
        A122["Dag 122<br/>Patta 63 · 0.9 ha"]
    end
    subgraph Y2004["After partition, 2004"]
        B310["Dag 310<br/>Patta 88 · 0.5 ha"]
        B120["Dag 120<br/>Patta 45 · 0.7 ha"]
        B121["Dag 121<br/>Patta 45 · 0.4 ha"]
        B122["Dag 122<br/>Patta 63 · 0.9 ha"]
    end
    subgraph RS["After resurvey, sample"]
        N42["New Dag 42<br/>Patta 88 / 91 · 0.5 ha"]
        N41["New Dag 41<br/>Patta 45 · 1.1 ha"]
        N43["New Dag 43<br/>Patta 63 · 0.9 ha"]
    end
    A120 -- "split · P-17/2004" --> B310
    A120 -- "split · P-17/2004" --> B120
    A121 -- "no change" --> B121
    A122 -- "no change" --> B122
    B310 -- "crosswalk CW-0413" --> N42
    B120 -- "merge · CW-0412" --> N41
    B121 -- "merge · CW-0412" --> N41
    B122 -. "map overlay only" .-> N43

    classDef ok fill:#d9f4e7,stroke:#0a7650,color:#14212e
    classDef gap fill:#ffedcc,stroke:#8a5000,color:#14212e
    classDef bad fill:#fde2de,stroke:#ad231b,color:#14212e
    class N41 ok
    class N43 gap
    class N42 bad
```

Areas are checked at every step (0.7 + 0.5 = 1.2 ha; 0.7 + 0.4 = 1.1 ha). Solid arrows cite a document; the dashed arrow is a possible link only.

### 3. Classification

- **Contradiction** is raised when facts live on the chosen date and mode disagree on patta or area (e.g. New Dag 42: crosswalk CW-0413 says Patta 88; mutation order M-52/2009 says Patta 91).
- **Gap** is raised when a link has no crosswalk entry or order behind it (New Dag 43 rests on a map overlay, and the missing crosswalk entry is named).
- **Source-linked** otherwise, and the view still carries "not a certified record".

### 4. Tamper-evident access log

Every read, consent, refusal and withdrawal is appended to the pattadar's log. Each entry's hash covers the previous entry's hash, so editing or deleting any entry breaks verification from that point on. SHA-256 is implemented in plain JavaScript (no dependency) and checked against Node's `crypto` in the test suite, including Assamese input. In production each entry would also be signed with the gateway's key.

---

## Architecture

Track A rules sit on the existing Landhub gateway; the Time Machine is the first service behind them. The authoritative record stays with DLRS and is only ever read.

```mermaid
flowchart LR
    subgraph OB["Outside builders, same terms for all"]
        BK["Banks and lenders"]
        FT["Fintechs"]
        LT["Legal-tech, surveyors"]
        CA["Citizen apps,<br/>incl. Government-backed"]
    end
    subgraph ST["Statutory routes"]
        DLT["District Land Tribunal"]
        COS["Circle Office"]
        CRT["Courts"]
    end
    PD["Pattadar<br/>app or CSC"]

    GW["<b>Landhub gateway: eight rules</b><br/>1 · Admission<br/>2 · Purpose and fields<br/>3 · Consent<br/>4 · Joint pattas<br/>5 · Fees<br/>6 · Liability<br/>7 · Audit and penalties<br/>8 · Tribal belts and blocks"]
    TM["Land Record Time Machine<br/>first governed service"]
    REC[("DLRS record<br/>authoritative")]
    AL["DLRS and<br/>District Commissioner"]
    CO2["Circle Officer<br/>statutory correction"]

    OB -- "API key, one purpose" --> GW
    PD -- "grant or withdraw consent" --> GW
    GW -- "hash-chained access log" --> PD
    GW --> TM
    style GW fill:#e6ebf1,stroke:#1b4f8a,stroke-width:2px,color:#14212e
    style TM fill:#d9f4e7,stroke:#0a7650,stroke-width:2px,color:#14212e
    ST --> TM
    TM -- "read only" --> REC
    GW -- "misuse pattern alert" --> AL
    TM -- "Contradiction or discrepancy notice" --> CO2
```

**Who implements.** DLRS owns the Order, the field matrix, corrections and the crosswalk standard; NIC Assam runs Landhub, the sandbox and the Time Machine; SLBC Assam brings two or three pilot lenders; Circle Officers settle contradictions; DLRS and DCs act on tribal-belt alerts; District Land Tribunals are free statutory users.

**Legal route.** A Government Order adopting the Access Terms, plus a standard agreement with each builder, once legal review confirms the Department's power to set conditions and penalties.

**Funding.** DILRMP 3.0 (2026–31, ₹565.50 crore) supports API-based State Land Stacks [[15]](#ref15), which need exactly this rulebook.

---

## Measuring success: the Department's six measures

| Measure (PS2) | How we measure it | Proposed target by month 6 |
|---|---|---|
| **A1** Terms adoptable with little change | Department legal review; revisions logged | Review done; required revisions resolved before notification |
| **A2** Lender time and cost to verify land | Month-1 baseline from bank files; months 4–6 logged | Median check within one working day; cost per check vs baseline |
| **A3** Reach to small and marginal holders | Share of checks on the free route; their days to sanction | Free-route share ≥ their share of applications; days to sanction below baseline |
| **B1** Time to rebuild a past record | One-time indexing per parcel; retrieval per query | Indexing time per parcel reported; **median retrieval under 5 minutes** |
| **B2** Parcels with an unbroken chain to 1996 | All pilot parcels classified; month-2 baseline | Set from month-2 sample; every break names the missing document |
| **B3** Accuracy vs 100 hand-verified cases | Blind Circle Office/DLRS panel; every link and event must match | **Routine 70: ≥ 95%** (≥ 67 correct, Wilson 95% CI ≈ 88–99%); hard 30 reported separately |

B3 validates the pilot method; it does not prove statewide accuracy.

---

## The six-month pilot

| Phase | Months | What happens |
|---|---|---|
| **Set-up** | 1–2 | Publish draft terms for comment · open the sandbox · issue the resurvey crosswalk standard · pick one plains circle where the resurvey starts early and one tribal-belt circle in a district slated for a District Land Tribunal · index three villages per circle · record baseline verification time and cost |
| **Live pilot** | 3–6 | Two or three SLBC lenders on the draft Order · rebuilds including splits and merges · free tier and fee tested on real volumes · independent review |

| In the six-month pilot | Later, only if the pilot measures are met |
|---|---|
| Draft Order tested with two or three lenders | Notified Order, open to all builders |
| Rebuilds incl. splits and merges in three villages per circle | Circle by circle with the resurvey, then statewide |
| Resurvey teams log dag links with evidence **from month 1** | Crosswalk standard in every resurvey village |
| Free tier and fee tested on real volumes | Fee schedule from pilot costs; NGDRS and ULI links |

The crosswalk standard runs from month 1 **whatever the pilot outcome**: it is the cheapest moment to capture old-to-new links.

---

## What we deliberately leave out, and the trade-offs

**Out of scope:** any State guarantee of title · write access for builders · NGDRS deed linkage until after the pilot · Sixth Schedule areas (BTR, Karbi Anglong, West Karbi Anglong, Dima Hasao) · automatic resolution of contradictions.

| Trade-off | How we handle it |
|---|---|
| Free smallholder checks may need a cross-subsidy from commercial fees | Tested in the pilot, not assumed; break-even fee = annual third-party running cost ÷ expected paid queries |
| Co-holder privacy costs lenders some speed | The assisted Circle Office route limits the delay |
| We report gaps rather than guess | Early coverage to 1996 will be partial but trustworthy; pilot lenders agree not to reject a loan on a Gap or Contradiction label alone |

---

## Run, build and test

### Just view it

Open **[rehanscripts.github.io/ich-policy](https://rehanscripts.github.io/ich-policy/)**, or download `index.html` and open it in any modern browser. It is a single self-contained file with no build step or server needed. (The Public Sans and Noto Sans Bengali web fonts load from Google Fonts; offline, it falls back to system fonts.)

### Build from source

```bash
git clone https://github.com/RehanScripts/ich-policy.git
cd ich-policy/prototype
python3 build.py                 # src/ → dist/index.html (+ dist/app.js for syntax checks)
cp dist/index.html ../index.html # publish to the GitHub Pages root
```

### Test

```bash
# Data and logic checks (Node 18+)
node test/datatest.js

# End-to-end UI checks (Python 3 + Playwright + Chrome)
pip install playwright
python3 test/run.py              # expects Chrome at /usr/bin/google-chrome; edit the path if needed
```

| Suite | What it checks |
|---|---|
| `datatest.js` | SHA-256 output matches Node `crypto` (incl. Assamese text) · reliability class for 9 dag/date/mode cases · bitemporal area, existence and holder queries · Assamese and Bengali dates, numerals and labels |
| `run.py` | Clicks through all 8 scenes in **desktop (1280 px), phone (390 px) and dark mode**: fee and consent outcomes per requester and parcel · bank responses `200 → 200 → 403` across public / consented / withdrawn · Contradiction and Gap labels · stood vs knew on 1 Jan 2005 · hash-chain verify, tamper, restore · safeguard alert · no horizontal overflow on any scene · no console errors. Saves screenshots to `test/shots/` |

---

## Repository structure

```
ich-policy/
├── index.html                 # Built prototype, served by GitHub Pages
├── docs/
│   └── screenshots/           # Images used in this README
└── prototype/
    ├── build.py               # Assembles src/ into dist/
    ├── src/
    │   ├── part1.html         # Layout, CSS (light/dark), the eight scenes
    │   ├── part2.js           # Synthetic village S-1: bitemporal facts, documents, lineage,
    │   │                      #   requesters, i18n (en/as/bn), SHA-256
    │   └── part3.js           # Router and scene logic: gateway, consent, Time Machine,
    │                          #   access log, safeguard
    ├── dist/                  # Build output
    └── test/
        ├── datatest.js        # Node data and logic checks
        └── run.py             # Playwright end-to-end checks
```

**Design choices.** Vanilla HTML, CSS and JavaScript with **zero runtime dependencies**, so any reviewer or NIC engineer can read the whole thing in one sitting. Accessible by default: semantic landmarks and ARIA labelling, 44 px touch targets, `prefers-reduced-motion` respected, automatic light/dark theme, and layouts verified at phone width.

---

## Limitations of this prototype

We would rather state these than have a reviewer find them.

- **Synthetic data only.** One village (S-1): eleven dags in the Time Machine and twelve source documents. It is not connected to Landhub, ILRMS or any Government system.
- **The resurvey is simulated.** Crosswalk entries dated 2027 are illustrative future entries, marked as such.
- **Classification rules are hand-encoded for this village.** The pilot replaces them with rules over the real indexed registers, and measure B3 tests them against hand-verified cases.
- **Assamese and Bengali strings are draft translations**, to be checked by fluent speakers before any citizen-facing use.
- **Prices and thresholds are illustrative.** The 2 ha free threshold follows our proposal; the commercial fee is set by the Department from pilot cost data. Misuse triggers (5 flagged parcels in 24 h) are example values.
- **Legal positions are subject to vetting** by the Revenue and Law Departments.

---

## References

<details>
<summary>Show all references</summary>

1. <a id="ref1"></a>NIC Assam, [ILRMS overview compendium](https://cdnbbsr.s3waas.gov.in/s3a501bebf79d570651ff601788ea9d16d/uploads/2021/09/2025010946.pdf) (data as of Dec 2024).
2. <a id="ref2"></a>NIC Assam, [Landhub API Gateway](https://landhub.assam.gov.in).
3. <a id="ref3"></a>SLBC Assam, [Agenda for the quarter ended March 2026](https://slbcne.nic.in/assam/agenda/Assam%20Agenda%20%20March'26.pdf).
4. <a id="ref4"></a>PIB, [Agriculture Census 2015-16 state data](https://pib.gov.in/PressReleasePage.aspx?PRID=2085181), PRID 2085181, 17 Dec 2024.
5. <a id="ref5"></a>Morung Express / IANS, [Assam to begin first statewide land resurvey](https://morungexpress.com/assam-to-begin-first-statewide-land-resurvey-himanta-biswa-sarma), Aug 2026.
6. <a id="ref6"></a>Deccan Chronicle, [Land resurvey errors: Nellore farmers unable to establish ownership](https://www.deccanchronicle.com/amp/southern-states/andhra-pradesh/land-resurvey-errors-nellore-farmers-unable-to-establish-ownership-1995967), 15 Oct 2026.
7. <a id="ref7"></a>NCeG, [Webland Loan Charge Creation Module, Andhra Pradesh](https://nceg.gov.in/assets/pdf/Loan_Charge_Creation.pdf).
8. <a id="ref8"></a>Business Standard, [Weak land records stall ULI scale-up](https://www.business-standard.com/industry/news/big-banks-slow-adoption-weak-land-records-stall-uli-scale-up-bankers-125082700907_1.html), Aug 2025; The Tribune / ANI, [Centre explores linking digital land records with ULI](https://www.tribuneindia.com/news/business/centre-explores-linking-digital-land-records-with-uli-to-improve-rural-credit-access-mord/), 18 Jul 2026.
9. <a id="ref9"></a>Internet Freedom Foundation, [Who reads your vehicle record?](https://internetfreedom.in/who-reads-your-vehicle-record-nic-gave-us-numbers-morth-gave-us-a-generic-webpage/)
10. <a id="ref10"></a>The News Minute, [How is Bhu Bharati different from Dharani](https://www.thenewsminute.com/telangana/how-is-bhu-bharati-telanganas-new-land-records-system-different-from-dharani), 2025.
11. <a id="ref11"></a>DPDP Act, 2023; DPDP Rules, 2025, G.S.R. 846(E), 13 Nov 2025. [SCC Online summary](https://www.scconline.com/blog/post/2025/11/14/meity-notified-digital-personal-data-protection-rules-2025/).
12. <a id="ref12"></a>European e-Justice Portal, [Land registers in Estonia](https://e-justice.europa.eu/topics/registers-business-insolvency-land/land-registers-eu-countries/ee_en).
13. <a id="ref13"></a>HM Land Registry, [Practice Guide 39: Rectification and indemnity](https://www.gov.uk/government/publications/rectification-and-indemnity/practice-guide-39-rectification-and-indemnity), ss. 6.4–6.5.
14. <a id="ref14"></a>ISO 19152-1:2024 (LADM); Thompson & van Oosterom, [Land Use Policy (2021)](https://repository.tudelft.nl/record/uuid:da15bd90-8a2d-4643-bf50-c06197a872bd).
15. <a id="ref15"></a>PIB, [Launch of DILRMP 3.0 Operational Guidelines](https://pib.gov.in/PressReleasePage.aspx?PRID=2308966), PRID 2308966, 10 Sep 2026.
16. <a id="ref16"></a>[Assam Land and Revenue Regulation, 1886](https://prsindia.org/files/bills_acts/acts_states/assam/1886/1886Assam1.pdf), Chapter X (ss. 160–164A), as amended.
17. <a id="ref17"></a>RBI, [Collateral-free agricultural loans](https://www.rbi.org.in/scripts/FS_Notification.aspx?Id=12755), RBI/2024-2025/96, 6 Dec 2024.
18. <a id="ref18"></a>The Sentinel, [Large areas in Assam tribal belts still under encroachment](https://www.sentinelassam.com/topheadlines/large-areas-in-assam-tribal-belts-still-under-encroachment), 13 Jul 2026.
19. <a id="ref19"></a>DIPR Assam, [CM launches Mission Basundhara](https://dipr.assam.gov.in/sites/default/files/swf_utility_folder/departments/dipr_webcomindia_org_oid_4/menu/document/cm_launches_mission_basundhara.pdf), No. 306/2021, 2 Oct 2021.
20. <a id="ref20"></a>[Assam District Land Tribunal Act, 2025](https://prsindia.org/files/bills_acts/acts_states/assam/2025/Act54of2025AS.pdf) (Act No. 54 of 2025).

</details>

---

<div align="center">

**Team Beyond Just Programming** · ICH Policy Hackathon 2027 · India Conference at Harvard

<sub>Illustrative prototype on synthetic data. Not connected to any Government system, not a certified record, and not endorsed by the Government of Assam. No Government branding is used.</sub>

</div>
