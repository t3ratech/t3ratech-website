## Website verification

- Stack: React 18, React Router, TypeScript and Vite; no framework migration is needed for styling changes.
- Typecheck: `npm run lint`. Production build: `npm run build`. Integrity tests: `npm test`.
- Browser regression checks: start a local dev/preview server, then run `SITE_URL=http://127.0.0.1:5201 node scripts/verify-layout.mjs`. The script checks seven viewport sizes, all nine pages, navigation, keyboard interactions and themes using a single headless browser.
- Browser checks default to `/usr/bin/brave-browser`; override with `BROWSER_BIN`. Screenshots default to `/tmp/site-shots`; override with `SHOT_DIR`.
- This workstation is memory-constrained. Run build and browser checks sequentially; `NODE_OPTIONS=--max-old-space-size=256` works for this website's build and tests. Do not stop unrelated services or browsers.
- For visual changes, preserve the existing content in `src/data.ts`, `src/constellationData.ts` and page components, along with the existing light/dark palette.

## MAJOR RULE: work until nothing is left (binding, operator rule 2026-12-31)

This applies to every LLM, agent and harness. It outranks any habit of reporting progress.

1. **Implement everything end to end.** Do not message the operator until there is no work left that you can do. No
   progress updates, recaps, lists of outstanding tasks, "next steps" or questions you can settle yourself. One report,
   at the very end.
2. **An unfinished item is work, not a line in a report.** If it can be done, do it. If it waits on a date or on someone
   else's review, schedule it to run by itself. Stop only for what truly needs the operator's body or secrets.
3. **Never wait idly.** While a build, test, scan or deploy runs in the background, start the next task.
4. **Work in bulk.** Make all the code changes across the whole task first, then build and test once at the end, not
   after every small edit.
5. **A question is answered, not acted on.** When the operator asks why, what or how, answer it and change nothing
   because of it.
