"""release_check: the `locale` manual row is asked exactly when a zh pool is new since the previous tag; pool hashes and
steam.py depots of a base pack (decision 753)."""
import json, sys, tempfile, unittest
from pathlib import Path
from unittest import mock

sys.path.insert(0, str(Path(__file__).resolve().parent))
import release_check as rc  # noqa: E402
import steam  # noqa: E402

BASE = ["app/data/pool.json", "app/data/pool.en.json", "app/data/bundles/base/pool.de.json"]
ZH = "app/data/bundles/chinese-base/pool.zh-Hans.json"


def trees(**by_rev):
    return lambda *a: "\n".join(by_rev[a[3]])


class Locale(unittest.TestCase):
    def new(self, prev_files, head_files):
        with mock.patch.object(rc, "git", trees(v1=prev_files, HEAD=head_files)):
            return rc.new_zh_pool("v1")

    def test_new_pool(self):
        self.assertTrue(self.new(BASE, [*BASE, ZH]))

    def test_no_zh_pool(self):
        self.assertFalse(self.new(BASE, BASE))

    def test_existing_pool_unchanged(self):
        self.assertFalse(self.new([*BASE, ZH], [*BASE, ZH]))

    def test_second_locale_is_new(self):
        self.assertTrue(self.new([*BASE, ZH], [*BASE, ZH, "app/data/pool.zh-Hant.json"]))

    def test_names_file_is_not_a_pool(self):
        self.assertFalse(self.new(BASE, [*BASE, "app/data/names.zh-Hans.json"]))

    def test_no_earlier_tag(self):
        with mock.patch.object(rc, "git", trees(HEAD=[*BASE, ZH])):
            self.assertTrue(rc.new_zh_pool(None))

    def test_checklist_scope(self):
        self.assertIn("locale", rc.checklist("content-only", "v1", False, zh_new=True))
        self.assertNotIn("locale", rc.checklist("content-only", "v1", False))
        self.assertIn("locale", rc.checklist("full", "v1", False, zh_new=True))
        self.assertIsNone(rc.checklist("content-only", "v1", False, zh_new=True)["locale"][1])


class BasePack(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.repo = Path(self.tmp.name)
        data = self.repo / "app" / "data"
        for rel, hash_ in [("pool.json", "e"), ("bundles/chinese-base/pool.en.json", "c"), ("bundles/chinese-base/pool.zh-Hans.json", "z"), ("bundles/colombia/pool.json", "k")]:
            (data / rel).parent.mkdir(parents=True, exist_ok=True)
            (data / rel).write_text(json.dumps({"hash": hash_}))
        (data / "bundles.json").write_text(json.dumps({"bundles": [
            {"id": "base", "kind": "base"}, {"id": "chinese-base", "kind": "base"}, {"id": "colombia", "kind": "region"}]}))

    def test_pool_hashes_name_the_pack(self):
        with mock.patch.object(rc, "REPO", self.repo):
            self.assertEqual(rc.pools(), {"es": "e", "en/chinese-base": "c", "zh-Hans/chinese-base": "z", "es/colombia": "k"})

    def test_base_pack_is_no_dlc(self):
        with mock.patch.object(steam, "REPO", self.repo):
            self.assertEqual(steam.base_packs(), {"chinese-base"})
            self.assertEqual(steam.bundles(), ["colombia"])

    def test_smoke_pairs_come_from_data(self):
        data = self.repo / "app" / "data"
        rows = json.loads((data / "bundles.json").read_text())
        rows["bundles"][0]["languages"] = ["es", "en", "de"]
        rows["bundles"][1]["languages"] = ["zh-Hans", "zh-Hant", "en"]
        (data / "bundles.json").write_text(json.dumps(rows))
        (data / "pool.en.json").write_text(json.dumps({"questions": [{"id": "a"}]}))
        (data / "pool.json").write_text(json.dumps({"questions": [{"id": "e"}]}))
        (data / "pool.de.json").write_text(json.dumps({"questions": []}))  # empty: not shipped
        (data / "bundles/chinese-base/pool.en.json").write_text(json.dumps({"questions": [{"id": "c"}]}))
        (data / "bundles/chinese-base/pool.zh-Hans.json").write_text(json.dumps({"questions": [{"id": "z"}]}))
        with mock.patch.object(rc, "REPO", self.repo):
            self.assertEqual(rc.smoke_pairs(), [("es", "base"), ("en", "base"), ("zh-Hans", "chinese-base"), ("en", "chinese-base")])


class Translations(unittest.TestCase):
    def step(self, script):
        with tempfile.TemporaryDirectory() as d:
            logs = Path(d)
            return rc.run("translations", logs, {"translations": [["sh", "-c", script]]})

    def test_fails_naming_the_exception(self):
        fail = self.step("echo 'task 2464: Rules: /^rules\\./ (es 63)'; exit 1")
        self.assertIn("task 2464", fail)
        self.assertIn("es 63", fail)

    def test_passes_with_none(self):
        self.assertIsNone(self.step("exit 0"))

    def test_is_a_step_of_both_checks(self):
        self.assertIn("translations", rc.STEPS)
        self.assertIn("translations", rc.demo_steps(Path("/x")))


if __name__ == "__main__":
    unittest.main()
