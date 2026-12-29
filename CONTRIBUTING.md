# Contributing

Bug reports and small pull requests are welcome. For a larger change, open an issue first so we can agree on it.

## Reporting a bug

Include your Chrome version, your operating system, and the steps that cause the problem. Leave your real email addresses out of screenshots.

## Making a change

1. Run `npm ci`, then `npm run dev`.
2. Load the `dist` folder in `chrome://extensions`, as described in the [README](README.md#installation).
3. Add or update a test in `tests` when behavior changes.
4. Run `npm run format`, `npm run lint`, `npm test` and `npm run build` before you open the pull request.

Two rules to keep in mind:

- The extension makes no network requests. Changes that add one, or a new permission, need a discussion first.
- Every message goes into both `public/_locales/en` and `public/_locales/uk`. A test checks that the two match.
