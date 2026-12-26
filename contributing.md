# Contributing to Reader Launcher

This is a maintainer-led project. Focused bug fixes, tests, and docs improvements are welcome. [@supermarsx](https://github.com/supermarsx) has final say on what merges; you are free to fork under the [MIT license](license.md).

## Start with the problem

- Check [existing issues](https://github.com/supermarsx/reader-launcher/issues). A useful bug report identifies the launcher build, Windows and viewer versions, configuration mode, what you expected, and what happened. Use invented filenames and redact logs. Use the [security policy](security.md) for private reporting.
- Small fixes can go straight to a focused pull request against `main`. Discuss large behavior or packaging changes in an issue before writing the patch.
- Keep the launcher separate from the viewer. Do not bundle viewer binaries, alter file associations, or add install/upgrade behavior without explaining ownership and rollback.

## Before opening a pull request

1. Make one change per PR. Explain the problem, what you changed, and how you checked it.
2. On Windows, follow the [build and test guide](docs/development.md). Run `pwsh -NoProfile -File scripts/lint.ps1` and `pwsh -NoProfile -File scripts/test.ps1`. Record any skipped checks.
3. For dispatch or packaging changes, test with a disposable viewer stub and invented PDFs. Check spaces, repeated whitespace, and invalid paths. Confirm the installed executable resolves the parent INI and that updates preserve user configuration.
4. For docs changes, check links and keyboard navigation. For visible changes, a short screenshot helps; remove personal details before sharing.
5. Do not commit generated binaries, credentials, personal PDFs, or logs. Submit only material you can license under the [project terms](license.md).

Follow the [code of conduct](code_of_conduct.md).
