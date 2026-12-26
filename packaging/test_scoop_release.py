from pathlib import Path
import hashlib
import json
import struct
import tempfile
import unittest
import zipfile

from scoop_release import ARCHIVE, EXE, INI, SOURCE, stage


class ScoopRecipeTests(unittest.TestCase):
    def fixture(self, root, kind):
        exe = bytearray(128)
        exe[:2] = b"MZ"
        struct.pack_into("<I", exe, 60, 64)
        exe[64:68] = b"PE\0\0"
        struct.pack_into("<H", exe, 68, kind)
        source = root / SOURCE
        with zipfile.ZipFile(source, "w") as archive:
            archive.writestr(EXE, exe)
            archive.writestr(INI, "[general]\nautodiscover=0\n")
        license_path = root / "license.md"
        license_path.write_text("Test license fixture")
        return source, hashlib.sha256(source.read_bytes()).hexdigest(), license_path, bytes(exe)

    def test_pins_each_detected_machine_and_persists_parent_config(self):
        for kind, arch in [(0x14C, "32bit"), (0x8664, "64bit"), (0xAA64, "arm64")]:
            with self.subTest(arch=arch), tempfile.TemporaryDirectory() as temp:
                root = Path(temp)
                source, digest, lic, exe = self.fixture(root, kind)
                out = root / "stage"
                stage(source, digest, lic, "0.26.2", out)
                manifest = json.loads((out / "reader-launcher.json").read_text())
                self.assertEqual(list(manifest["architecture"]), [arch])
                self.assertEqual(manifest["persist"], "launcher.ini")
                package = out / ARCHIVE
                self.assertEqual(manifest["architecture"][arch]["hash"],
                                 hashlib.sha256(package.read_bytes()).hexdigest())
                with zipfile.ZipFile(package) as archive:
                    self.assertEqual(archive.read("bin/" + EXE), exe)
                    self.assertEqual(archive.read("license.md"), lic.read_bytes())
                    self.assertIn(b"autodiscover=0", archive.read("launcher.ini"))

    def test_old_release_bad_digest_and_unknown_arch_refused_without_writes(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            source, digest, lic, _ = self.fixture(root, 0)
            output = root / "stage"
            for tag, sha in [("0.26.1", digest), ("0.26.2", "0" * 64), ("0.26.2", digest)]:
                with self.subTest(tag=tag, sha=sha), self.assertRaises(ValueError):
                    stage(source, sha, lic, tag, output)
                self.assertFalse(output.exists())
