## When to use

When asking an agent to add or update content in this repository.

## Rules

1. **Don’t invent.** If a number, date or result wasn’t given, leave the field out or set `draft: true`.
2. **Content lives in `content/`.** Components in `src/` don’t hold editorial text.
3. **Action + result.** Every brag entry says what was done and what changed.
4. **Curation.** Reading with no takeaway of my own stays out.

## Steps

1. Identify the collection: `projects`, `experience`, `certifications`, `brag`, `skills`, `content-created` or `reading`.
2. Copy an existing file from the same collection as a template.
3. Fill in the fields; the schema is in `src/types/content.ts`.
4. Run `npm run build`. An invalid field stops the build and names the file.

## Final checklist

- [ ] Nothing was assumed.
- [ ] The `pt` and `en` texts say the same thing.
- [ ] The build passed.
