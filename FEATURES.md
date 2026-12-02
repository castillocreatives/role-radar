# Role Radar — feature catalog

Snapshot of the live Role Radar app as of 2026-11-29. Features are grouped into what was added recently (mid-November onward) and the core tracker they build on. Field definitions are in `docs/data-model.md`.

## Recently added

### Fractional & gigs track
- **Track switch** at the top (`Full-time roles` / `Fractional & gigs`), with open counts on each tab and left/right arrow-key switching. Roles with `track: "fractional"` go to the gigs tab.
- **Side-work policy note** shown on the gigs tab: check your employment agreement and outside-work policy and steer clear of your employer's competitors and clients.
- **Gig-specific cards:** engagement-type badge (`engagement`), and facts for Pay (`rate`), Time (`hours`), Where, Length (`duration`) and Posted, in place of base pay / reports-to / leader.
- **Gig-specific wording:** "Approve to pursue", "I applied / signed up", "It's closed"; statuses read "Pursuing · pitch queued", "Applied / signed up", "Closed · missed".
- **Draft pitch:** approving a gig queues the next daily run to draft a pitch, shown on the card as "Your pitch (draft)" (`pitch`).
- **Side-work preferences form** (minimum hourly rate, hours per week, when you can work, kinds of work, notes), saved to `settings/gigProfile` and used by the scan to pick and score gigs.
- **Gig scope in the rubric:** fractional/part-time contracts, advisor networks, paid expert calls, adjunct teaching, courses and paid AI-expert work; standing sign-ups appear once, dated postings get live checks.
- **Gig logistics scoring:** rate vs. side-work minimum and hours vs. available time.
- **"Deadline in 14d" stat** on the gigs tab.

### Missed status (postings removed before you applied)
- New **Missed** status filter chip and `missed` status, distinct from Passed.
- **"Posting removed" / "It's closed"** button on open and approved cards; **"It's back up · reopen"** on missed cards.
- **Dashed amber card style** for missed roles, with a note showing how many days the role was on the radar before it came down (from `scanDate` → `statusAt`).
- **"Missed roles lasted ~Nd · apply within Nd"** stat: median lifespan of missed postings, turned into an apply-by rule of thumb.
- Rubric copy explaining that the scan treats missed roles as wanted: finds more like them, flags look-alikes to move on fast, reopens reposts.

### Live-posting checks
- **"May be removed" flag** (`liveFlag`) on open/approved cards when the scan suspects a posting is down, with **Confirm removed** and **Still live** buttons.
- **"Still live"** clears the flag and stamps `liveCheckedAt`; approved cards show **"Checked live YYYY-MM-DD"**.
- **"May be removed" count** in the stats row.

### Deadlines
- **Deadline banner** on open, approved and needs-info cards ("Deadline … · today / tomorrow / in N days") from a `deadline` field.

### Quality-of-life
- **Remembered view:** track, status filter, appeal filters and sort persist in `localStorage` (`rr-view`).
- **Remote filter** also matches gig `hours` text.
- **Empty states** that point to your approved roles when nothing is waiting for a decision, and a gigs-specific empty state.
- **View-only mode:** viewers without write permission see no action buttons and disabled forms.
- **Dark mode** via `prefers-color-scheme`, with a `data-theme` override.

## Core tracker (existing)
- Ranked cards from the daily scan, with a priority score ring (70+ highlighted).
- Scoring: Appeal /10, Match /100, Logistics /100, Response odds High/Medium/Low. Priority = 35% match + 35% appeal + 20% response + 10% logistics.
- Status workflow: New → Approved (queued for the daily run to tailor resume + cover letter and submit) → Applied; Pass; Needs info; move back to open / undo approval.
- Filters: Open / Approved / Applied / Passed / All; Female-led, Beauty / fashion, Remote. Sorts: Priority, Match, Appeal, Likelihood, Newest found.
- Expandable "Why it fits · gaps · how to stand out · mission".
- Application answers form (`settings/applyProfile`) the daily run uses to fill forms; stops with *Needs info* when a question isn't covered.
- Scan metadata (`meta/scan`): last scan date, summary, "Screened out this scan" list.

## Data model
Collection `roles`, one document per role. Fields added recently: `track`, `engagement`, `rate`, `hours`, `duration`, `pitch`, `deadline`, `liveFlag`, `liveCheckedAt`, and the `missed` status value.
