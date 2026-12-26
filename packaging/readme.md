# Reader Launcher package recipes

This is a release staging tool for a **verified** standard Reader Launcher ZIP. It does not publish to a bucket or put a package on GitHub. Do not generate a recipe for public release 0.26.1; it has known argument and discovery defects.

After a native Windows smoke test and checksum verification, stage a local Scoop manifest and archive:

```powershell
python packaging/scoop_release.py --zip reader_launcher_package.zip --sha256 <verified-sha256> --tag <exact-release-tag> --out scoop-staging
```

Upload both staged assets to the same exact release only after verifying them. The generator derives the target architecture from the binary, keeps the configuration one directory above the executable, and persists the INI across Scoop upgrades. The manifest does not install a viewer or change file associations. Verify on a clean Windows profile before distributing. WinGet and Chocolatey are not currently published.
