# Kickoff intake, first 90 minutes

Nothing gets built before this is written down. The sealed product arrives at kickoff (3 Jan 17:17 IST).

## 0-15 min: open and observe only
- [ ] Open the target build on desktop. Do not open devtools beyond the console tab.
- [ ] Log every route you can reach and every control on it, in the surface map below.
- [ ] Note the states the app itself shows: loading, empty, error, success, disabled, focus.

## 15-45 min: surface map (the deliverable of this hour)
- [ ] Every screen: route, title, purpose.
- [ ] Every component per screen: header, nav, table, toolbar, filter, modal, toast, menu.
- [ ] Every workflow: click path from entry to completion, including cancel and back.
- [ ] Every shortcut and modifier the UI advertises.
- [ ] Persistence: what survives reload, what is server-side, what is local.
- [ ] Responsive behaviour: what reflows, what hides, at which widths.
- [ ] Copy inventory: labels, empty-state text, error text (re-author in our own words, same meaning).

## 45-70 min: spec sheet
- [ ] Type scale and weights per role.
- [ ] Spacing rhythm and container widths.
- [ ] Colour tokens, light and dark.
- [ ] Radii, borders, shadows.
- [ ] Motion: durations and easing for open/close/hover.

## 70-90 min: plan
- [ ] Priority order by judge weight: fidelity, working controls, state/shortcuts, complete states.
- [ ] Cut list: what we will not build, written down.
- [ ] Repo skeleton deployed with our shell, before the first feature.

## Standing rules
- Clean-room only: no DOM dumps, no copied CSS or JS, no hotlinked assets.
- Every screen we ship must have loading, empty and error states.
- No console warnings at any commit.


---

# AI tool disclosure (template)

Fill this in before submission and link it from the repo README.

- Tools used, by name and version:
- What each tool did (scaffolding, components, tests, copy, review):
- What a human reviewed line by line:
- What was authored by hand: stylesheets, components, tokens:
- Clean-room statement: no target DOM, CSS, JS or assets were copied, mirrored or hotlinked; all markup, styles and components were authored for this build.
- Attribution: this build is labelled a Clone Hackathon entry on the deployed page and in the repo README.


---

# 60-second walkthrough script (template)

| Seconds | Shot | Line |
|---|---|---|
| 0-5 | Deployed app, first screen | What this app is, in one sentence |
| 5-15 | Main workflow, start to finish | The one path the judge must see working |
| 15-25 | Secondary controls: toolbar, filter, modal | Every control works |
| 25-35 | Keyboard: open palette, navigate, undo | Shortcuts and undo, on camera |
| 35-45 | Reload with state intact | Persistence |
| 45-52 | Empty, loading and error states | The states most builds skip |
| 52-58 | Responsive: resize to phone | Mobile parity |
| 58-60 | Repo, README, disclosure | Clean-room and attribution |

Record at 1080p, 60 seconds hard cap, no music, cursor visible.
