(() => {
  "use strict";
  const index = [
    ["PowerShell command builder", "builders.html#command-builder", "build command line quote apostrophe PDF file path copy"],
    ["INI configuration builder", "builders.html#ini-builder", "build launcher.ini viewer executable explicit path autodiscover fixed delay copy config"],
  [
    "Download and extract",
    "index.html#install",
    "Get started Install and open your first PDF. Reader Launcher is a Windows utility for opening a PDF in an existing viewer after an optional delay. It does not install a viewer or alter your Windows defaults. Install a PDF viewer you trust, such as SumatraPDF or Adobe Acrobat Reader. Download reader_launcher_package.zip from the 0.26.1 release . Prefer the standard archive over the optional UPX build. Verify its SHA-256 before extracting it into a directory you control."
  ],
  [
    "Choose your viewer",
    "index.html#first-launch",
    "Get started Install and open your first PDF. The launcher reads launcher.ini one directory above the executable . Give it a dedicated parent directory and place the executable in a bin subfolder. ReaderLauncher/ launcher.ini bin/ reader_launcher.exe Set the full path to a viewer already installed on your PC. Leave discovery off in release 0.26.1. [general] execpath=C:\\Program Files\\SumatraPDF\\SumatraPDF.exe autodiscover=0 sleep=500 Open a PDF from the ReaderLauncher directory: .\\bin\\reader_launcher.exe 'C:\\Users\\Me\\Documents\\Example.pdf' Known 0.26.1 limits: If a filename contains repeated spaces, open that exact file directly in the vie"
  ],
  [
    "Where to go next",
    "index.html#next",
    "Get started Install and open your first PDF. Set delays, viewer options, and logs. Use command-line examples and understand the limits. Diagnose a missing viewer, wrong file, or failed download."
  ],
  [
    "File location and viewer",
    "usage.html#location",
    "Configuration Understand the INI before changing how the launcher starts a viewer. Use a dedicated parent directory, put the executable in bin , and put launcher.ini in its parent. The working directory and executable directory are not substitutes for that rule. A sample INI is available in the repository. Set execpath to the installed viewer’s executable, not a folder or a shortcut."
  ],
  [
    "Fixed and random delays",
    "usage.html#delay",
    "Configuration Understand the INI before changing how the launcher starts a viewer. [general] sleep=500 sleeprand=0 Delay values are in milliseconds. Use sleep=0 for no fixed delay. The built-in delay when omitted is 1000 ms, while the example file sets 500. For varying delays, set sleeprand=1 and choose sleepmin and sleepmax in ascending order. The built-in bounds are 950 and 1950; older configurations can use sleeprandom as a fallback."
  ],
  [
    "Autodiscovery and execution",
    "usage.html#discovery",
    "Configuration Understand the INI before changing how the launcher starts a viewer. Use autodiscover=0 with 0.26.1. The released search can omit entries from autodiscover_sources ; a missing INI can enable discovery rather than falling back to your preferred viewer. autodiscover_persist=0 avoids writing a discovered path to disk. Use execstyle=ShellExecute for normal opening. Run , RunWait , and Cmd are legacy choices; avoid shell modes for externally supplied filenames."
  ],
  [
    "Logging and diagnostics",
    "usage.html#logs",
    "Configuration Understand the INI before changing how the launcher starts a viewer. [general] logenabled=1 logfile=C:\\Users\\Me\\ReaderLauncher\\logs\\reader-launcher.log logappend=1 loglevel=4 Logs are off by default. Levels are 0 off, 1 error, 2 warning, 3 info, and 4 debug. Use a location under your control. Paths and viewer arguments can be sensitive; redact logs before sharing. debug shows diagnostics, debugnosleep skips the delay, and debugnoexec suppresses launch; it does not necessarily suppress log or config writes."
  ],
  [
    "Viewer-specific presets",
    "usage.html#presets",
    "Configuration Understand the INI before changing how the launcher starts a viewer. Optional extra_params and preset pass viewer-specific arguments from the INI; preset names a value in [presets] . A switch for one viewer may have a different effect in another. Leave both unset for normal opening, and do not test printing presets on a live printer."
  ],
  [
    "Open a PDF",
    "commands.html#open",
    "Command line Use the launcher in a shortcut or local script. .\\bin\\reader_launcher.exe 'C:\\Users\\Me\\Documents\\Example.pdf' Use an absolute path, quoted as one argument. In 0.26.1, quotes do not fix filenames with repeated spaces. Open those directly in your viewer."
  ],
  [
    "Help and version",
    "commands.html#versions",
    "Command line Use the launcher in a shortcut or local script. .\\bin\\reader_launcher.exe --help .\\bin\\reader_launcher.exe --version Help and version output may use a dialog unless console behavior is configured. The released option parser can miss its last switch; use the INI for reliable settings rather than relying on wrapper switches. A zero exit code alone is not proof that the requested PDF reached the viewer."
  ],
  [
    "Shortcuts and delayed opening",
    "commands.html#shortcuts",
    "Command line Use the launcher in a shortcut or local script. Put the full path to the launcher and the full PDF path in separate quoted arguments in the shortcut Target. Keep only the delay, explicit viewer, and optional logging in your dedicated INI. Test a known file and then a deliberately missing file before building a dependent workflow. \"C:\\Users\\Me\\ReaderLauncher\\bin\\reader_launcher.exe\" \"C:\\Users\\Me\\Documents\\Example.pdf\""
  ],
  [
    "No viewer or wrong viewer",
    "troubleshooting.html#viewer",
    "Troubleshooting Check the filename, viewer path and package before changing system settings. Check the INI is one folder above reader_launcher.exe . Check execpath points to the viewer executable. Test that executable separately. Set autodiscover=0 . Do not edit the registry to work around 0.26.1 discovery."
  ],
  [
    "Wrong file, repeated spaces, or no visible PDF",
    "troubleshooting.html#wrong-file",
    "Troubleshooting Check the filename, viewer path and package before changing system settings. 0.26.1 can collapse spaces inside a filename and still report success. Choose the exact file inside the viewer rather than relying on the launcher for such names. A quick test should use two files with distinguishable names and contents, not a production document. Do not switch to a shell execution mode to work around quoting."
  ],
  [
    "Verify the standard ZIP",
    "troubleshooting.html#checksums",
    "Troubleshooting Check the filename, viewer path and package before changing system settings. Get-FileHash -LiteralPath .\\reader_launcher_package.zip -Algorithm SHA256 Select-String -LiteralPath .\\checksums.txt -Pattern 'reader_launcher_package.zip' -SimpleMatch Use the manifest from the same release. Compare the hash for the exact filename. Matching hashes detect mismatched bytes; they do not prove signing or make an antivirus warning safe to bypass."
  ],
  [
    "Uninstall or reset",
    "troubleshooting.html#uninstall",
    "Troubleshooting Check the filename, viewer path and package before changing system settings. For a manual ZIP install, close the launcher and remove only its dedicated folder after saving any configuration or logs you intend to keep. This does not uninstall the viewer. If you used a package manager, remove the launcher through that same manager."
  ],
  [
    "Published downloads",
    "packages.html#downloads",
    "Packages Download choices, version rules, and what package managers do not do. Release 0.26.1 provides a standard portable ZIP and alternative standalone and UPX builds. Start with the standard ZIP and its checksum. Adobe Acrobat Reader and other PDF viewers are not bundled."
  ],
  [
    "Package-manager status",
    "packages.html#managers",
    "Packages Download choices, version rules, and what package managers do not do. Do not assume there is a public Scoop, WinGet, or Chocolatey listing. A release must have a verified launcher artifact and a matching hash before a package recipe can point at it. Package-manager installation must preserve the application's one-folder-up INI arrangement, leave file associations unchanged, and let you choose your own installed viewer."
  ],
  [
    "How to read release status",
    "packages.html#releases",
    "Packages Download choices, version rules, and what package managers do not do. Use GitHub Latest for public downloads. An Actions artifact or a green lint job is not a published release. A newer source commit does not fix a binary you already downloaded."
  ],
  [
    "Build from source",
    "development.html#build",
    "Development Build and test on Windows; keep distribution separate from unverified builds. Use Windows, PowerShell and AutoIt with Aut2Exe and Au3Check. Version-labeled builds should identify the exact tested source and the actual executable architecture. UPX and rcedit are optional helpers, not evidence that the viewer can open a document. pwsh -NoProfile -File scripts/lint.ps1 pwsh -NoProfile -File scripts/test.ps1 pwsh -NoProfile -File scripts/build.ps1 See the entry point , test harness and build scripts . Test against a disposable checkout; a binary in dist resolves its parent INI to the checkout root."
  ],
  [
    "What native smoke tests should prove",
    "development.html#runtime-tests",
    "Development Build and test on Windows; keep distribution separate from unverified builds. Use a disposable argv-recording viewer stub. Check exact argument counts and values for spaces, repeated whitespace, and Unicode; missing or directory viewer paths must not start another process. Test single and ordered discovery candidates separately. Check the packaged executable, not only the source parser, and inspect any skip report when native AutoIt tools are absent."
  ],
  [
    "CI and release verification",
    "development.html#automation",
    "Development Build and test on Windows; keep distribution separate from unverified builds. The repository has an auto-release workflow chained to Build. That alone does not establish that the released tag matches the tested binary. Before promotion, verify source SHA, executable version, exact asset list and digests, then confirm the live URLs. The docs are deployed separately from app binaries."
  ]
];
  const input = document.getElementById("search");
  const results = document.getElementById("results");
  const status = document.getElementById("search-status");
  if (!input || !results || !status) return;
  const render = () => {
    const terms = input.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    results.replaceChildren();
    results.hidden = !terms.length;
    if (!terms.length) { status.textContent = ""; return; }
    const matches = index.filter(([label, , keywords]) => terms.every(t => (label + " " + keywords).toLowerCase().includes(t)));
    status.textContent = matches.length ? matches.length + " matching sections." : "No matching sections.";
    for (const [label, href] of matches) {
      const row = document.createElement("li"), link = document.createElement("a");
      link.textContent = label;
      link.href = href;
      row.append(link);
      results.append(row);
    }
    if (!matches.length) {
      const row = document.createElement("li");
      row.textContent = "No matching sections.";
      results.append(row);
    }
  };
  input.addEventListener("input", render);
  input.addEventListener("keydown", event => {
    if (event.key === "Escape") { input.value = ""; render(); }
    if (event.key === "ArrowDown" && !results.hidden) {
      const first = results.querySelector("a");
      if (first) { event.preventDefault(); first.focus(); }
    }
  });
  render();
})();
