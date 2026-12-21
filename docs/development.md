# Reader Launcher development

[Back to the README](../readme.md)

## Source and build

Build on Windows with PowerShell and AutoIt. The entry point is [`src/reader_launcher.au3`](../src/reader_launcher.au3); the icon assets are in [`assets/`](../assets/). Install AutoIt with Aut2Exe and Au3Check. UPX and rcedit are optional helpers.

From the repo root:

```powershell
pwsh -NoProfile -File scripts/lint.ps1
pwsh -NoProfile -File scripts/test.ps1
pwsh -NoProfile -File scripts/build.ps1
```

Build output goes to `dist/`. The compiled executable there reads `launcher.ini` from the repository root, just as a direct run from `src/` does. Use a disposable checkout and test inputs. Some checks are skipped when AutoIt tools are unavailable; inspect the output before treating a run as native verification.

## Tests and releases

- [Test notes](../tests/README.md) cover INI validation and the AutoIt test harness.
- [`scripts/format.ps1`](../scripts/format.ps1) runs the external formatter when available.
- [`scripts/bump-version.ps1`](../scripts/bump-version.ps1) updates the [`version`](../version) file and the version constants and resources in the AutoIt source.
- [`scripts/verify-release.ps1`](../scripts/verify-release.ps1) checks artifacts against the generated checksums.
- [GitHub Actions](https://github.com/supermarsx/reader-launcher/actions) runs format, lint, test and build workflows. A successful Build can trigger the auto-release workflow.
