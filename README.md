# Handoff Check

Compare four required fields from a structured support case to its draft handoff. Source values are authoritative in this fixture. This does not evaluate translations, authenticate references or send messages.

![Example result](preview.png)

## Reproduce

Open **index.html** in a browser. No server or packages required. Run **node test.cjs** for automated checks. Use the buttons from left to right, or jump directly to a state. Each recalculates from the same input.

- Baseline → Draft
- Run check → 1 / 4 match
- Restore context → 3 / 4 match
- Link transcript → 4 / 4 match

## Edit data

Use source and draft objects with the four string fields shown. An empty string means missing. The displayed Urdu prompt is fixed example context. Edit data accepts JSON under 50,000 characters. Export JSON saves the visible decision report. Use synthetic inputs only. Files remain local.

## Motivation

Inspired by the [Proto QA role description](https://proto.careers-page.com/jobs/bdb8b5ec-ccbc-4bbe-ae54-d55c529f5c8b). Independent demonstration by Irham Shafi. This is a hypothetical failure mode, with no access to production data or evidence of a defect in Proto.


