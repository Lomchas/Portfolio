# Acceptance smoke · 30 December 2026 (COT)

This documents a read-only public-deployment smoke check with synthetic examples, not a production customer rollout. Site main at 441d0a9; suite main at ee4c213. Public endpoints (the portfolio catalog and the nine apps) returned HTTP 200. Eight screenshots returned 200 image/webp.

| Demo | Browser observation |
|---|---|
| Norte | 7 suggested transfers, 65/123 uncovered units filled in example |
| Órbita | 2 task conflicts, critical-path schedule displayed |
| Reconix | B02 ambiguity opened; selected L02 with synthetic reason, 4/5 reconciled |
| Ruta | example plan 41.621 km, modeled improvement 11.907 km |
| Campo | inspection form, local empty history; offline-ready indicator |
| Conteo | selected example SKU 77001, added 1 then undid to 0; offline-ready indicator |
| Guardia | 5 open, 2 overdue, 1 preventive, 1 duplicate omitted |
| Abasto | prioritization changes $1,347,000 proposed spend to $1,167,000 within $1,200,000 synthetic budget |
| CRM | Kanban renders 7 demo leads; heuristic local scoring disclaimer present |

Site catalog: 8 cards, distinct app/source/guide links, Backend filter returns 2, Reconix detailed card returns 1, case flow/evidence/limitations visible; accent-insensitive search returns Órbita, reset returns all 8. Desktop viewport 1363×936 with document scrollWidth 1353. CV route opens iframe displaying cv.pdf without modifying it. Guide heading IDs were inspected in the rendered GitHub page; six stale fragments were corrected and exact expected strings added to unit tests.

Campo and Conteo manifests responded 200 and specify standalone scope, start URL and icon sizes. Offline-ready UI was observed, not a simulated network disconnection. Physical mobile, camera, install, offline reload, full end-to-end matrix, real contact message and server-side production auth are **not** covered. Suite branch preview is protected by Vercel; no bypass or permission changes. Site preview loaded correctly. Public demos use fictitious data; enterprise pilot is local and separate.
