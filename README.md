# <img src="public/icons/icon48.png" width="32" alt=""> CopyEmails

[![CI](https://github.com/MarkusGalant/copy-emails/actions/workflows/ci.yml/badge.svg)](https://github.com/MarkusGalant/copy-emails/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
![Platform: Chrome 123+](https://img.shields.io/badge/platform-Chrome%20123%2B-lightgrey.svg)

A small Chrome extension for copying your own email addresses. Click the icon, pick an email, and it's on your clipboard.

[Українською](README.uk.md)

<img src="docs/demo.gif" width="800" alt="Opening CopyEmails on a sign-up page, clicking an email and pasting it into the form">

## Features

- **Two clicks.** Open the popup and click an email. A checkmark confirms the copy, and the popup closes by itself.
- **Starts with your email.** The list already has the email of the current Chrome profile.
- **Your own list.** Add any other addresses you use, and remove the ones you don't need.
- **Private.** The list stays in your browser. The extension makes no network requests and can't read the pages you visit.
- **Light and dark.** The popup follows your system's theme.
- **English and Ukrainian.** The language follows Chrome's.

## Requirements

- Chrome 123 or later
- [Node.js](https://nodejs.org) 26 or later, to build the extension

## Installation

CopyEmails isn't in the Chrome Web Store yet, so build it from source:

```bash
git clone https://github.com/MarkusGalant/copy-emails.git
cd copy-emails
npm ci
npm run build
```

Then load it into Chrome:

1. Open `chrome://extensions` and turn on **Developer mode**.
2. Click **Load unpacked** and choose the `dist` folder.
3. Pin CopyEmails from the puzzle icon in the toolbar.

## Usage

| To | Do this |
| --- | --- |
| Copy an email | Click the CopyEmails icon, then the email |
| Add an email | Right-click the icon, choose **Options**, type the email and press **Add** |
| Remove an email | Right-click the icon, choose **Options** and press **×** next to the email |

## Limitations

- Extensions can't see other Chrome profiles or your other signed-in accounts, so add those emails by hand once.
- The list isn't synced: each Chrome profile on each computer has its own.
- Emails you add are saved in lower case.

## Privacy

The list is kept in the browser's local storage on your device. The extension asks only for these permissions:

| Permission | Why |
| --- | --- |
| `identity`, `identity.email` | Read the current profile's email |
| `storage` | Remember the list on this device |

## Development

Built with [Vue](https://vuejs.org) and bundled with [Vite](https://vite.dev). Tests use [Vitest](https://vitest.dev).

```bash
npm ci
npm run dev
```

`npm run dev` rebuilds `dist` on every change in `src`; reopen the popup to see it. After changing anything in `public`, run `npm run build` and reload the extension in `chrome://extensions`.

| Command | Description |
| --- | --- |
| `npm run dev` | Rebuilds `dist` on every change in `src` |
| `npm run build` | Builds the extension into `dist` |
| `npm test` | Runs the tests |
| `npm run test:watch` | Reruns the tests on every change |
| `npm run lint` | Checks the code with ESLint and Prettier |
| `npm run format` | Fixes lint problems where possible and formats the code |
| `npm run package` | Tests, builds and creates `copy-emails.zip` for the Chrome Web Store (macOS or Linux) |

### Project structure

| Path | Purpose |
| --- | --- |
| `src/popup/` | The list of emails to copy |
| `src/options/` | The page for adding and removing emails |
| `src/shared/` | Startup code and styles used by both |
| `public/` | Manifest, icons and translations, copied to `dist` as they are |
| `tests/` | Tests |
| `docs/` | Source for the PNG icons and the demo GIF |

## Contributing

Bug reports and small pull requests are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) first.

## License

Released under the [MIT License](LICENSE). The build includes Vue (MIT) and Lucide (ISC); their notices are in `dist/third-party-licenses.md`.
