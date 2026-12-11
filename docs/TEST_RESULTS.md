est results

Date: 11 December 2026
Browser/version: Google Chrome (exact version to be recorded)
Preview method and screen widths: Local project preview; tested at 375px and 1280px, including 200% zoom.
Branch or commit tested: Record the branch and commit tested.

Check

Exact input/actions

Expected

Actual

Result

Empty proposal

Submit all fields empty

Validation; no event added

Browser required-field message appeared

Pass

Whitespace

Spaces in title, description and location

Rejected after trimming

Submission rejected

Pass

Safe text

Submit <b>My Event</b> as title

Literal tags displayed

Only My Event appeared; investigation required

Not verified

No search matches

Search for Moonbase Festival

Empty state and count zero

Empty state appeared; count was zero

Pass

Repeated save/remove

Save, remove and save Festival of Lights

One selection; 20 points

One selection; 20 points

Pass

Text limits

Enter text beyond field limits

Excess input prevented

Excess input prevented

Pass

Combined filters

Search festival, select Sports, then reset

Empty state; all events return

No matching events; events returned after reset

Pass

Filter independence

Save Festival of Lights, hide it with search

Event remains in My Schedule

Event remained saved

Pass

Keyboard access

Tab, Shift+Tab, Enter and Space

Controls reachable and usable; visible focus

All tested controls worked

Pass

Mobile layout

Viewport width 375px

No horizontal scrolling or clipped content

No horizontal scrolling; content and buttons fit

Pass

Desktop layout

Viewport width 1280px

Layout remains usable

Layout remained usable

Pass

Zoom

Browser zoom at 200%

Content and controls remain usable

Content and controls remained usable

Pass

Persistence

Save an event, refresh; clear and refresh

Saved state restored; cleared state remains empty

Both behaviours worked

Pass

Bugs and retests

Issue link: Not yet recorded.

Fix: No confirmed bug fix yet.

Repeated check and result: Pending investigation of the safe-text test.

Additional edge case: Awaiting feedback from Tr. Mishael if no genuine bug is identified.

Known limitations / untested areas

Exact Chrome version not yet recorded.

Screen-reader testing not yet performed.

Additional storage edge cases and browser storage blocking not yet tested.

Another-person usability test not yet performed.

Safe-text test requires further investigation.

Bug issue and any required bug-fix PR are still outstanding.