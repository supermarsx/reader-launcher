# Reader Launcher usage

[Back to the README](../readme.md)

## Configuration

The executable reads `..\launcher.ini` relative to its own directory. Keep the executable in a dedicated subfolder and copy [the example INI](../launcher.example.ini) to the parent. Run without elevation for ordinary use. Keep the INI and viewer path under your control.

**Before first launch on 0.26.1:** set `execpath` to the full path of a viewer executable you already have installed and set `autodiscover=0`. Automatic discovery is unreliable in this release. Do not rely on the launcher to find your viewer when the INI is missing.

All settings below belong in `[general]`.

| Setting | Meaning |
| --- | --- |
| `execpath` | Full path to an installed viewer. Disable discovery to keep this choice fixed. |
| `sleep` | Fixed delay in milliseconds. Defaults to 1000 when omitted; the example INI sets 500. |
| `sleeprand`, `sleepmin`, `sleepmax` | Enable a random delay with `sleeprand=1`. The built-in bounds are 950 and 1950 milliseconds; the legacy key `sleeprandom` is read if the newer key is absent. |
| `autodiscover`, `autodiscover_sources`, `autodiscover_persist` | Keep `autodiscover=0` for 0.26.1. A missing INI enables discovery automatically; it is intended to search registry entries and common installation paths. `autodiscover_persist=0` prevents writing a discovered path back to the INI. |
| `execstyle` | Keep `ShellExecute` for opening PDFs. `Run` and `RunWait` are available for legacy local integrations. Avoid shell-based launch modes for external input. |
| `logenabled`, `logfile`, `logappend`, `loglevel` | Logging is off by default. See the example below. |
| `debug`, `debugnosleep`, `debugnoexec` | Enable debug dialogs, skip the configured delay, or suppress the viewer launch. Set these in the INI. Suppressing launch does not by itself disable log writes or discovery persistence. |
| `extra_params`, `preset` | Optional viewer-specific arguments from the INI. `preset` selects an entry in the `[presets]` section; support for each argument depends on the viewer. Leave these unset for ordinary PDF opening. |
| `console` | Requests console output for help and version messages. |

**Note for 0.26.1:** The launcher can collapse repeated spaces inside a quoted filename. For example, `Quarter  1.pdf` can be passed as `Quarter 1.pdf`. If a filename has repeated spaces, open that exact PDF directly in the viewer instead. For launcher settings, use the INI: this release can miss the last switch and forward launcher flags to the viewer. A zero exit code does not confirm the viewer opened the document.

## Logging

To diagnose a launch, choose a local path you control:

```ini
[general]
logenabled=1
logfile=C:\Users\Me\ReaderLauncher\logs\reader-launcher.log
logappend=1
loglevel=4
```

Levels are 0 (off), 1 (errors), 2 (warnings), 3 (info), and 4 (debug). Logs can contain document paths and parameters. Remove sensitive entries before sharing.

## Verify a download

Download `checksums.txt` from the same [release](https://github.com/supermarsx/reader-launcher/releases) as the ZIP. From the download directory:

```powershell
Get-FileHash -LiteralPath .\reader_launcher_package.zip -Algorithm SHA256
Select-String -LiteralPath .\checksums.txt -Pattern 'reader_launcher_package.zip' -SimpleMatch
```

Compare the displayed SHA-256 values for the same filename. A matching checksum checks the download against the published file list; it is not a signature and doesn't override an antivirus warning.

## Removing the launcher

Delete the dedicated launcher directory if you no longer want it. Keep any unrelated files or logs you intend to retain. This does not uninstall the PDF viewer.
