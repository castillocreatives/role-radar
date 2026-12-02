# Data model

Role Radar keeps everything in the artifact's database (`window.claude.use("db")`). The page and the daily scan agent both read and write it.

## `roles` (collection)

One document per full-time role or gig. The document id is a kebab-case slug, usually `company-title` (e.g. `lumen-beauty-cos-ceo`).

| Field | Type | Notes |
|---|---|---|
| `company`, `title` | string | |
| `url` | string | The employer's own posting or ATS page, never an aggregator. |
| `track` | `"fractional"` or absent | Absent = full-time role. `"fractional"` puts it on the *Fractional & gigs* tab. |
| `engagement` | string | Gigs only: `Fractional`, `Contract project`, `Advisor network`, `Expert calls`, `Teaching`, `Course`, `AI expert work`. |
| `location`, `office` | string | `office` is the in-office policy (e.g. `Hybrid · 3 days`). Blank for gigs. |
| `comp` | string | Posted base range for full-time roles. |
| `rate`, `hours`, `duration` | string | Gigs only. Pay as stated, time commitment, length. |
| `posted` | string | Posted date, or `Standing…` for standing sign-ups. |
| `deadline` | ISO date or `""` | Shows a countdown banner while the role is open or approved. |
| `reportsTo`, `leader` | string | |
| `femaleLed` | boolean | Drives the *Female-led* filter and stat. |
| `sector`, `mission` | string | `sector` feeds the *Beauty / fashion* filter. |
| `tags` | string[] | e.g. `Female-led`, `Remote`, `≤3 days`, `Move fast`, `Teaching`. |
| `appeal` | 0–10 | |
| `match` | 0–100 | |
| `likelihood` | `High` / `Medium` / `Low` | Response odds. |
| `logistics` | 0–100 | Pay vs. target, office days (or rate and hours for gigs). |
| `priority` | number | Stored for querying; the page recomputes it (formula below). |
| `why`, `gaps`, `angle` | string | Shown in the expandable notes. |
| `pitch` | string | Gigs: draft pitch prepared by the daily run. |
| `status` | string | `new`, `approved`, `applied`, `needs-info`, `passed`, `missed`. |
| `statusAt` | ISO timestamp | When the status last changed. |
| `scanDate` | ISO date | When the scan first found it. With `statusAt`, gives how long a missed role was up. |
| `applyNote` | string | Status of prepared materials, or why a run stopped. |
| `liveFlag` | string | Non-empty = "May be removed" banner with the evidence. |
| `liveCheckedAt` | ISO timestamp | Last check that confirmed the posting live. |

**Priority** = round(0.35 × match + 3.5 × appeal + 0.2 × response + 0.1 × logistics), where response is High 85, Medium 55, Low 30.

### Status lifecycle

```
new ──approve──▶ approved ──(you or the run submits)──▶ applied
 │                  │
 ├──pass──▶ passed  ├──posting removed──▶ missed ──reposted / reopen──▶ new
 └──run can't fill a form──▶ needs-info
```

`passed` means you chose not to pursue it. `missed` means the posting came down first; the scan treats missed roles as a "more like this" signal and reopens them if reposted.

## `meta/scan` (document)

| Field | Notes |
|---|---|
| `lastScan` | Human-readable date of the last run. |
| `summary` | One or two sentences; replaces the page's subtitle. |
| `screenedOut` | string[] of `"Company, Title: reason"`. |

## `settings/applyProfile` (document)

Standing answers for application forms: `workAuth`, `sponsorship`, `salary`, `notice`, `relocate`, `linkedin`, `eeo` (`decline` or `ask`), `source`, `notes`, `updatedAt`. Never store ID numbers or passwords here.

## `settings/gigProfile` (document)

Side-work preferences: `minRate`, `maxHours`, `when`, `kinds`, `notes`, `updatedAt`.
