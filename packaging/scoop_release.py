#!/usr/bin/env python3
"""Stage a Scoop recipe for an independently verified Reader Launcher release."""
import argparse
import hashlib
import json
from pathlib import Path
import re
import struct
import zipfile

SOURCE = "reader_launcher_package.zip"
ARCHIVE = "reader-launcher-scoop.zip"
EXE = "reader_launcher.exe"
INI = "launcher.example.ini"
REPO = "https://github.com/supermarsx/reader-launcher"
MACHINES = {0x14C: "32bit", 0x8664: "64bit", 0xAA64: "arm64"}


def machine(data):
    if len(data) < 64 or data[:2] != b"MZ":
        raise ValueError("Missing DOS header")
    pe = struct.unpack_from("<I", data, 60)[0]
    if pe < 64 or pe + 6 > len(data) or data[pe:pe+4] != b"PE\0\0":
        raise ValueError("Missing PE header")
    arch = MACHINES.get(struct.unpack_from("<H", data, pe+4)[0])
    if not arch:
        raise ValueError("Unsupported PE machine")
    return arch


def stage(package, verified_hash, license_path, tag, output):
    if not re.fullmatch(r"v?(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)", tag):
        raise ValueError("Use an exact three-component stable release tag")
    version = tag.removeprefix("v")
    if version == "0.26.1":
        raise ValueError("0.26.1 has known argument and discovery defects")
    if package.name != SOURCE or not re.fullmatch(r"[a-fA-F0-9]{64}", verified_hash):
        raise ValueError("Expected standard ZIP and independently verified SHA256")
    raw = package.read_bytes()
    if hashlib.sha256(raw).hexdigest() != verified_hash.lower():
        raise ValueError("Release ZIP checksum mismatch")
    import io
    with zipfile.ZipFile(io.BytesIO(raw)) as z:
        names = z.namelist()
        if len(names) != len(set(names)) or set(names) not in ({EXE, INI}, {EXE, INI, "license.md"}):
            raise ValueError("Unexpected ZIP layout; do not extract")
        if any(i.file_size > 64_000_000 for i in z.infolist()):
            raise ValueError("Unexpected ZIP member size")
        exe, example = z.read(EXE), z.read(INI)
    arch = machine(exe)
    license_text = license_path.read_bytes()
    if not license_text.strip():
        raise ValueError("Missing project license")
    output.mkdir()
    with zipfile.ZipFile(output / ARCHIVE, "x", zipfile.ZIP_DEFLATED) as z:
        for name, data in [
            ("bin/" + EXE, exe),
            (INI, example),
            ("launcher.ini", b"[general]\r\nautodiscover=0\r\n"),
            ("license.md", license_text),
        ]:
            info = zipfile.ZipInfo(name)
            info.compress_type = zipfile.ZIP_DEFLATED
            z.writestr(info, data)
    digest = hashlib.sha256((output / ARCHIVE).read_bytes()).hexdigest()
    manifest = {
        "version": version,
        "description": "Open a PDF in a separately installed viewer after an optional delay.",
        "homepage": REPO,
        "license": "MIT",
        "architecture": {arch: {"url": f"{REPO}/releases/download/{tag}/{ARCHIVE}", "hash": digest}},
        "bin": [["bin\\" + EXE, "reader-launcher"]],
        "persist": "launcher.ini",
        "notes": "Before first launch, set execpath to your installed viewer in the persisted launcher.ini. Keep autodiscover=0 for explicit viewer selection.",
    }
    (output / "reader-launcher.json").write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")


if __name__ == "__main__":
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--zip", type=Path, required=True)
    p.add_argument("--sha256", required=True, help="Trusted expected hash, independently verified")
    p.add_argument("--license", type=Path, default=Path("license.md"))
    p.add_argument("--tag", required=True)
    p.add_argument("--out", type=Path, required=True)
    a = p.parse_args()
    stage(a.zip, a.sha256, a.license, a.tag, a.out)
