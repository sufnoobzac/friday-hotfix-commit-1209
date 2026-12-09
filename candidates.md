# Friday 5 PM hotfix commit — candidate log

Judge order: **C1** real hotfix subject → **C2** sharpness (what broke + fixed) → **C3** plausible log line → **C4** situational wit → **C5** restraint.

Scale 1–5 per criterion (5 = strongest).

## Draft pool (24)

| # | Line | Chars | Drop reason |
|---|------|-------|-------------|
| 1 | Fix checkout null deref when cart line outlives session TTL | 59 | survivor |
| 2 | Fix checkout 500 from null cart line after session expiry | 54 | survivor |
| 3 | Revert deploy that blanked prod DATABASE_URL connection | 49 | survivor |
| 4 | Run missing orders index migration before weekend traffic | 52 | survivor |
| 5 | Fix DST offset skipping subscription renewal cron run | 51 | survivor |
| 6 | Patch Redis session prefix wiped by premature deploy hook | 54 | survivor |
| 7 | Restore API after rollout dropped auth middleware on /v2 | 53 | survivor |
| 8 | Fix webhook 500 from strict base64 padding on payment bodies | 57 | survivor |
| 9 | Renew edge TLS cert chain expiring mid-Friday deploy window | 54 | survivor |
| 10 | Fix connection pool exhaustion after cache stampede on deploy | 57 | survivor |
| 11 | Re-enable cart totals killed by feature flag in production | 51 | survivor |
| 12 | Fix invoice batch NPE on empty tax jurisdiction field | 48 | survivor |
| 13 | Unstick writes: extend RDS storage before autoscale lag hits | 55 | dropped: reads like Slack, not commit subject |
| 14 | Friday hotfix: sorry | 19 | dropped: slogan, not a commit subject |
| 15 | PROD IS DOWN!!! rollback now | 28 | dropped: exclamation, not a subject |
| 16 | JIRA-8842 fix prod | 17 | dropped: ticket noise |
| 17 | It was DNS (again) | 18 | dropped: joke headline, no fix verb |
| 18 | Fix the thing Bob broke at 4:59 | 31 | dropped: blame / not plannable in shared log |
| 19 | Deploy good version | 19 | dropped: vague, no breakage named |
| 20 | Hotfix all the bugs before the bar | 34 | dropped: alcohol ref, vague |
| 21 | Fix OAuth state cookie not set on HTTPS redirect after deploy | 54 | survivor |
| 22 | Revert canary that served stale cart from CDN edge cache | 51 | survivor |
| 23 | Fix idempotency collision storm retrying payment webhooks | 52 | survivor |
| 24 | Patch race in deploy hook clearing sessions mid-checkout | 51 | survivor |

## Survivors — ratings

| # | Line | Chars | C1 | C2 | C3 | C4 | C5 |
|---|------|-------|----|----|----|----|-----|
| 1 | Fix checkout null deref when cart line outlives session TTL | 59 | 5 | 5 | 5 | 3 | 5 |
| 2 | Fix checkout 500 from null cart line after session expiry | 54 | 5 | 4 | 5 | 3 | 5 |
| 3 | Revert deploy that blanked prod DATABASE_URL connection | 49 | 5 | 5 | 5 | 4 | 5 |
| 4 | Run missing orders index migration before weekend traffic | 52 | 5 | 4 | 4 | 4 | 5 |
| 5 | Fix DST offset skipping subscription renewal cron run | 51 | 5 | 5 | 5 | 3 | 5 |
| 6 | Patch Redis session prefix wiped by premature deploy hook | 54 | 5 | 5 | 4 | 4 | 5 |
| 7 | Restore API after rollout dropped auth middleware on /v2 | 53 | 5 | 4 | 5 | 3 | 5 |
| 8 | Fix webhook 500 from strict base64 padding on payment bodies | 57 | 5 | 5 | 5 | 2 | 5 |
| 9 | Renew edge TLS cert chain expiring mid-Friday deploy window | 54 | 5 | 4 | 4 | 4 | 4 |
| 10 | Fix connection pool exhaustion after cache stampede on deploy | 57 | 5 | 4 | 5 | 3 | 5 |
| 11 | Re-enable cart totals killed by feature flag in production | 51 | 5 | 4 | 5 | 3 | 5 |
| 12 | Fix invoice batch NPE on empty tax jurisdiction field | 48 | 5 | 4 | 5 | 2 | 5 |
| 21 | Fix OAuth state cookie not set on HTTPS redirect after deploy | 54 | 5 | 4 | 5 | 2 | 5 |
| 22 | Revert canary that served stale cart from CDN edge cache | 51 | 5 | 4 | 5 | 3 | 5 |
| 23 | Fix idempotency collision storm retrying payment webhooks | 52 | 5 | 4 | 4 | 2 | 5 |
| 24 | Patch race in deploy hook clearing sessions mid-checkout | 51 | 5 | 5 | 5 | 4 | 5 |

Shortlist for pairwise: **1, 2, 3, 5, 6, 24** (top C2/C1 balance).

## Pairwise verdicts (judge order)

| A | B | Winner | First deciding criterion |
|---|---|--------|---------------------------|
| 1 | 2 | **1** | C2: "null deref" + causal TTL beats symptom-only "500" |
| 1 | 3 | **1** | C2: checkout/user impact vs infra revert; both sharp; 1 names code-level fix engineers grep for |
| 1 | 5 | **1** | C2: checkout down at 5 PM beats batch cron; edge for tired on-call |
| 1 | 6 | **1** | C2: tied sharpness; 1 wins C3 (simpler, no Redis jargon) |
| 1 | 24 | **1** | C2: null deref root cause vs race narrative; 1 fewer words |
| 3 | 5 | **3** | C2: DATABASE_URL blank is instant dread; DST cron is slower parse |
| 2 | 3 | **3** | C2: revert env typo slightly sharper than generic 500 |
| 3 | 24 | **3** | C3: classic revert line vs Patch race (both fine); 3 more universal Friday deploy story |

Tournament champion from shortlist: **#1**.

## Grill — shortlist #1

❓ **Q1 — C1:** Would a staff engineer read this as a real Friday production hotfix subject, not a slogan?

➡️ Yes. Imperative **Fix**, names subsystem (**checkout**), failure mode (**null deref**), and trigger (**cart line outlives session TTL**) — standard post-incident shape.

---

❓ **Q2 — C2:** Does a tired engineer at 5 PM know what broke and that it is fixed?

➡️ Yes. Broke: checkout hits null deref when session ends but cart row remains. Fixed: **Fix** prefix promises the guard or lifecycle change; no need for a second line.

---

❓ **Q3 — C3:** Could this sit in `git log` without embarrassment?

➡️ Yes. No ticket IDs, no jokes, no ALL CAPS, no trailing period, 59 chars (under 72). Reads like something merged before locking laptops.

---

❓ **Q4 — C4:** Any wit from the situation without a bolted pun?

➡️ Mild: **outlives session TTL** echoes the classic "deploy Friday / session edge case" pain without saying "Friday" or memeing. Restraint keeps it at 3/5 — intentional.

---

❓ **Q5 — C5:** Filler, exclamation marks, explaining?

➡️ No filler words. Every token carries failure anatomy.

---

❓ **Q6 — Revision:** Does #2 beat #1 pairwise after this grill?

➡️ No. #2's **500** is symptom; #1's **null deref** + **outlives session TTL** is sharper for log archaeology. Keep **#1**.

## Final entry line

```
Fix checkout null deref when cart line outlives session TTL
```

59 characters, 59 UTF-8 bytes (ASCII).

## main.ts revision note

First `main.ts` draft used line #2 (`Fix checkout 500 from null cart line after session expiry`). Revised after grill to winning line #1 (stronger C2).