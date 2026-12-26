<img src="assets/adobe_reader_logo.png" alt="Reader Launcher icon" width="100">

# Reader Launcher

A small Windows utility that opens a PDF in your installed viewer after an optional delay. Use it in a shortcut or a local script when you need to choose the viewer or control when it starts. It does not install a PDF viewer or change your Windows default apps.

[![Download latest release](https://img.shields.io/badge/download-latest%20release-b42532?style=flat-square)](https://github.com/supermarsx/reader-launcher/releases/latest)
[![Docs](https://img.shields.io/badge/docs-handbook-b42532?style=flat-square)](https://supermarsx.github.io/reader-launcher/)
[![Downloads](https://img.shields.io/github/downloads/supermarsx/reader-launcher/total?style=flat-square)](https://github.com/supermarsx/reader-launcher/releases)
[![License](https://img.shields.io/badge/license-MIT-314155?style=flat-square)](license.md)

## Quick start

1. Install a PDF viewer, such as Adobe Acrobat Reader or SumatraPDF.
2. On the [latest release](https://github.com/supermarsx/reader-launcher/releases/latest), download `reader_launcher_package.zip` and extract it to a folder you control. Prefer this standard package to the optional UPX-compressed package.
3. Before first launch, set the viewer’s full executable path in [`launcher.ini`](#choose-a-viewer-and-delay) and keep `autodiscover=0`. Automatic discovery is unreliable in 0.26.1.
4. In PowerShell, from the extracted folder, open a PDF:

   ```powershell
   .\reader_launcher.exe 'C:\Users\Me\Documents\Example.pdf'
   ```

## Choose a viewer and delay

The launcher reads `launcher.ini` **one directory above the executable**, not alongside it. Give the app its own parent folder so it does not pick up an unrelated configuration:

```text
ReaderLauncher/
  launcher.ini
  bin/
    reader_launcher.exe
```

Copy [`launcher.example.ini`](launcher.example.ini) to the parent folder as `launcher.ini`, or start with:

```ini
[general]
execpath=C:\Program Files\SumatraPDF\SumatraPDF.exe
autodiscover=0
sleep=500
```

Use the actual full executable path on your PC. `sleep=500` waits half a second; `sleep=0` removes the fixed delay. For a varying delay, set `sleeprand=1` and choose `sleepmin` and `sleepmax` in milliseconds.

## Troubleshooting

| Symptom | Check |
| --- | --- |
| Viewer isn't found or the wrong one opens | Set an explicit `execpath`, keep `autodiscover=0`, and confirm the INI is one folder above the EXE. |
| PDF doesn't open, or a different PDF opens | In 0.26.1, the launcher can collapse repeated spaces even in a quoted filename. For those names, open the exact PDF directly in the viewer. |
| Antivirus blocks the executable | Don't bypass the warning. Check that the asset came from the release, [compare its checksum](docs/usage.md#verify-a-download), and report a persistent detection. |

## More

[Handbook](https://supermarsx.github.io/reader-launcher/) · [Configuration](https://supermarsx.github.io/reader-launcher/usage.html) · [Troubleshooting](https://supermarsx.github.io/reader-launcher/troubleshooting.html) · [Building and testing](https://supermarsx.github.io/reader-launcher/development.html) · [Changelog](changelog.md) · [License](license.md)
