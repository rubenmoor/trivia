"""Where the authoring tools find their files (plans/19-repo-layout.md, D-35).

authoring may read app/, never the other way round; the game's paths come from paths.py.
"""
import os
from pathlib import Path

AUTHORING = Path(__file__).resolve().parent.parent  # authoring/
REPO = AUTHORING.parent

import paths as app_paths  # noqa: E402  (authoring/tools/paths.py)

SOURCE_POOL = AUTHORING / "data" / "questions.json"  # every question, with reviews and pipeline fields
TARGETS = AUTHORING / "data" / "targets.json"  # pool targets per bundle (D-53)
HEALTH_ACKS = AUTHORING / "data" / "health-acks.json"  # the developer's acks of failing batches (plan 15, D-55)
AUDIO_CREDITS = REPO / "app" / "client" / "public" / "audio" / "CREDITS.md"  # rows read by app/client/credits.ts
AUDIO = AUDIO_CREDITS.parent  # shipped audio files
FONTS = REPO / "app" / "client" / "public" / "fonts"  # zh-*.woff2: subsets by app/desktop/subset-fonts.mjs (decision 767)
SFX_RECORDS = AUTHORING / "data" / "sfx"  # one provenance record per sound effect file (plan 223)
MUSIC_RECORDS = AUTHORING / "data" / "music"  # one provenance record per library track (plan 221)
SPOT_CHECKS = AUTHORING / "data" / "spot-checks.json"  # human spot checks per batch (plan 16)
ENGLISH_KEYS = AUTHORING / "data" / "english-keys.json"  # English answer + concept per non-en source (decision 232)
DEMO_LIST = AUTHORING / "data" / "demo.json"  # the demo's question ids of base (decision 339)


def demo_list(bundle="base"):
    """A base bundle's demo list: base's demo.json, another's demo-<id>.json (decision 865)."""
    return DEMO_LIST if bundle == "base" else AUTHORING / "data" / f"demo-{bundle}.json"

UI_FLAGS = AUTHORING / "data" / "ui-flags.json"  # the developer's flags on UI strings in /gallery (plan 100)
REGIONAL_CATEGORIES = AUTHORING / "data" / "regional-categories.json"  # general list for qgen taxonomy (decision 213)
AXES_FILE = AUTHORING / "data" / "question-axes.json"  # question styles as axes (D-37)
CONCEPTS = AUTHORING / "data" / "concepts"  # one concept list per subcategory of base (D-37)
BUNDLE_SOURCES = AUTHORING / "data" / "bundles"  # another bundle's concepts/ and question-axes.json (D-43)
PROMPTS = AUTHORING / "tools" / "prompts"
REPORTS = AUTHORING / "reports"
DIST = AUTHORING / "ui" / "dist"
WORK = Path(os.environ.get("TRIVIA_WORK") or REPO / "work")  # gitignored pipeline work files
DEMO_WORK = WORK / "demo"  # qgen demo --propose's proposal (plan 174); another base bundle's in demo/<id>/


def demo_work(bundle="base"):
    return DEMO_WORK if bundle == "base" else DEMO_WORK / bundle

GALLERY = WORK / "gallery"  # trivia-gallery's shots and manifest (plan 100)
GALLERY_DEMO = WORK / "gallery-demo"  # the same for trivia-gallery --demo (plan 176)
MUSIC_WORK = WORK / "music"  # trivia-music: catalogue, originals, stems, loops (plan 221)
SFX_WORK = WORK / "sfx"  # trivia-sfx: downloads by group, conversion temp files (plan 223)
SOUND_BRIEF = WORK / "sound-brief"  # audition candidates for /sounds (plan 220)
CANDIDATES = WORK / "media"  # Commons candidates per question
EXPORT = app_paths.POOL  # what the game reads: app/data/pool.json
AGE_GROUPS = app_paths.AGE_GROUPS  # age groups and the focus group (D-38)
BUNDLES = app_paths.BUNDLES  # question bundles (D-39)
POOL_FILE = app_paths.pool  # a bundle's pool per locale (es: pool.json, D-81); a pack's in app/data/bundles/<id>/ (decision 66)
POOL_FILES = app_paths.pool_files  # every exported pool file that exists
DEMO_DATA = app_paths.DEMO_DATA  # app/data/demo/: the demo's pools (decision 339)
DEMO_POOL = app_paths.demo_pool
BUNDLE_DATA = app_paths.BUNDLE_DATA  # app/data/bundles/: a pack's files
NAMES = app_paths.names  # app/data/[bundles/<id>/]names.<locale>.json (D-81)


def base_related(bundle):
    """authoring/data/bundles/<id>/base-related.json: a theme's subcategory → base subcategories it goes beyond (plan 184)."""
    return BUNDLE_SOURCES / bundle / "base-related.json"


def related(bundle):
    """authoring/data/bundles/<id>/related.json: a further base bundle's subcategory → its neighbours (plan 231)."""
    return BUNDLE_SOURCES / bundle / "related.json"


def scopes(bundle):
    """authoring/data/bundles/<id>/scopes.json: a further base bundle's subcategory → scope, origin, language, samples (plan 231)."""
    return BUNDLE_SOURCES / bundle / "scopes.json"


def from_base(bundle):
    """authoring/data/bundles/<id>/from-base.json: a further base bundle's map base subcategory → its own, or null (plan 230)."""
    return BUNDLE_SOURCES / bundle / "from-base.json"


def fit(bundle):
    """authoring/data/bundles/<id>/fit.json: a further base bundle's fit verdict per `base` source (plan 230)."""
    return BUNDLE_SOURCES / bundle / "fit.json"


def translations(locale):
    """authoring/data/questions.<locale>.json: one locale's translations of the source (D-81)."""
    return AUTHORING / "data" / f"questions.{locale}.json"
