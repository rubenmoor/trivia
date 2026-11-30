"""Concept lists and question axes (plans/20-pipeline-efficiency.md part 2, D-37). Never ships (D-35).

A subcategory's concept list lives in authoring/data/concepts/<slug>.json for base, and in
authoring/data/bundles/<bundle>/concepts/<slug>.json for another bundle (D-43): its facets, its fit for
the question axes, and its concepts (name, facet, known_at, maybe `retired`), maybe its `top_ups` (date, added, unused after). How often a concept
was used is counted from the pool, never stored. Drawing is plain code: concepts with fewer
questions first, axis values that are rarely used first.
"""
import json, re, unicodedata
from collections import Counter

import atomic  # authoring/tools/atomic.py
import categories  # authoring/tools/categories.py: (bundle, subcategory) of a question (D-99)
from layout import AXES_FILE, BUNDLE_SOURCES, CONCEPTS

AXES = ["move", "stimulus", "clue", "answer_kind", "lens"]
FIT_AXES = ["move", "stimulus", "lens"]  # scored per subcategory (PE-9)
DRAW_ORDER = ["stimulus", "move", "answer_kind", "clue", "lens"]  # media first: its rules are the tightest
LOW_STOCK = 30  # a list with fewer unused concepts gets a top-up
TARGET_SIZE = 250  # upper end of the list size (OQ-38); `qgen concepts --fill` tops up to it
TOP_UP = 60  # concepts asked for in a top-up for low stock
OPTIONS = 3  # axis combinations offered per slot
OFFERED_FACTOR = 0.3  # weight of a value an earlier slot of the subcategory already offered


def slug(text):
    """File name of a subcategory's lists and work files: ASCII, lowercase, dashes."""
    text = unicodedata.normalize("NFKD", text).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")


STOP_WORDS = {"el", "la", "los", "las", "un", "una", "de", "del", "der", "die", "das"}  # es, de; Latin text only


def _with_base(text):
    """(char, its base letter: the last non-mark character), so a letter's second mark (ồ, ễ) folds too."""
    base = " "
    for c in text:
        if not unicodedata.category(c).startswith("M"):
            base = c
        yield c, base


def key(name):
    """Normalized name: what has to be unique across subcategories (OQ-40). Unicode: NFKD, accents folded,
    casefold, letters and digits of any script kept (Han too); es/de stop words dropped."""
    text = unicodedata.normalize("NFKD", name.replace("ß", "ss"))  # ß: de
    text = "".join(c for c, base in _with_base(text) if not (unicodedata.category(c) == "Mn" and base.isascii()))  # Latin accents only
    text = unicodedata.normalize("NFKC", text).casefold()
    text = re.sub(r"[\u02b0-\u02ff]", "", text)  # modifier letters (ʻokina, ʼ) vanish, as before: Kauaʻi = Kauai
    # ASCII punctuation separates words; other punctuation (’ – «) vanishes, as before
    words = "".join(c if c.isalnum() else " " if c.isascii() else "" for c in text).split()
    return " ".join(w for w in words if w not in STOP_WORDS)


CJK = re.compile(r"[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]+")


def cjk_bigrams(text):
    """CJK runs as space-separated character bigrams (a lone character stays): no word boundaries to split on."""
    return CJK.sub(lambda m: " ".join(m[0][i:i + 2] for i in range(max(len(m[0]) - 1, 1))), text)


# --- axes ---------------------------------------------------------------------

def axes_path(bundle="base"):
    """A bundle's own question-axes.json if it has one, else base's (D-41)."""
    own = BUNDLE_SOURCES / bundle / "question-axes.json"
    return own if bundle != "base" and own.exists() else AXES_FILE


def load_axes(bundle="base"):
    return json.loads(axes_path(bundle).read_text(encoding="utf-8"))


def values(axes_def, axis):
    return list(axes_def["axes"][axis]["values"])


def broken_rules(combo, rules):
    """Rules a (possibly partial) combination breaks. A rule counts once all its `if` axes are set."""
    out = []
    for r in rules:
        if any(a not in combo for a in r["if"]) or any(combo[a] not in vs for a, vs in r["if"].items()):
            continue
        if any(a in combo and combo[a] not in vs for a, vs in r["then"].items()):
            out.append(r)
    return out


def axes_problems(axes_value, axes_def):
    """(errors, warnings) for a question's `axes`: unknown values are errors; broken rules only
    warnings, since older questions were tagged after the fact (OQ-39)."""
    if not isinstance(axes_value, dict) or sorted(axes_value) != sorted(AXES):
        return [f"axes must have exactly {', '.join(AXES)}"], []
    errors = [f"axes.{a}: unknown value {axes_value[a]!r}" for a in AXES if axes_value[a] not in values(axes_def, a)]
    if errors:
        return errors, []
    return [], [f"axes break a rule: {json.dumps(r, ensure_ascii=False)}" for r in broken_rules(axes_value, axes_def["rules"])]


def axes_text(axes_def, only=None):
    """The axes and their values as prompt text; `only` limits it to {axis: values used}."""
    lines = []
    for a in AXES:
        ax = axes_def["axes"][a]
        lines.append(f"### {a}: {ax['label']}")
        lines += [f"- `{v}`: {why}" for v, why in ax["values"].items() if only is None or v in only.get(a, ())]
    return "\n".join(lines)


# --- concept lists --------------------------------------------------------------

def concepts_dir(bundle):
    return CONCEPTS if bundle == "base" else BUNDLE_SOURCES / bundle / "concepts"


def path(bundle, sub):
    """Where the bundle's subcategory's list is: in the bundle's concept folder (D-43, D-99)."""
    return concepts_dir(bundle) / f"{slug(sub)}.json"


def load(bundle, sub):
    p = path(bundle, sub)
    if not p.exists():
        return None
    try:
        return json.loads(p.read_text(encoding="utf-8"))
    except json.JSONDecodeError as e:  # name the file, as qgen.load_json (circular import)
        raise json.JSONDecodeError(f"{p}: {e.msg}", e.doc, e.pos) from None


def save(bundle, sub, data):
    atomic.write_json(path(bundle, sub), data)


def uses(pool_questions, bundle, sub):
    """Questions per concept name in the bundle's subcategory, all statuses (they all count as asked)."""
    return Counter(q["concept"] for q in pool_questions if categories.key(q) == (bundle, sub) and q.get("concept"))


def unused(lst, used):
    return [c for c in lst["concepts"] if not c.get("retired") and not used.get(c["name"])]


def draw_concepts(lst, used, difficulties, rng):
    """One concept per target difficulty, all different (D-38, plan 13). From a window
    |known_at − d| ≤ 1, widened to ±2, ±3 … only while it holds no unused concept; inside it the
    fewest questions win, random among ties. Retired concepts never. A skip (`skips`) counts as a
    use, so a concept the drafter declined isn't drawn again while another is available."""
    uses_of = lambda c: used.get(c["name"], 0) + c.get("skips", 0)
    picked, out = set(), []
    for d in difficulties:
        pool = [c for c in lst["concepts"] if not c.get("retired") and c["name"] not in picked]
        if not pool:
            break
        dist = lambda c: abs(c["known_at"] - d)
        fresh = [c for c in pool if not uses_of(c)]
        width = max(1, min(map(dist, fresh or pool)))
        window = [c for c in pool if dist(c) <= width]
        least = min(map(uses_of, window))
        c = rng.choice([c for c in window if uses_of(c) == least])
        picked.add(c["name"])
        out.append(c)
    return out


def axis_usage(pool_questions, bundle, sub):
    """How the tagged questions use each value: {"sub": (Counters, n), "pool": (Counters, n)}."""
    tagged = [q for q in pool_questions if q.get("axes")]
    mine = [q for q in tagged if categories.key(q) == (bundle, sub)]
    return {scope: ({a: Counter(q["axes"][a] for q in qs) for a in AXES}, len(qs))
            for scope, qs in (("sub", mine), ("pool", tagged))}


def base_weight(axes_def, axis, v):
    return axes_def.get("weights", {}).get(axis, {}).get(v, 1)


def value_weight(axes_def, axis, v, fit, usage, offered):
    """Base weight × fit (move, stimulus, lens) × a factor per scope that drops when the value is
    used more than its expected share (base weight / sum of base weights): 1 / (1 + used / expected).
    A value already offered to an earlier slot of the subcategory counts OFFERED_FACTOR as much."""
    w = base_weight(axes_def, axis, v) * (fit.get(axis, {}).get(v, 3) if axis in FIT_AXES else 1)
    expected = base_weight(axes_def, axis, v) / sum(base_weight(axes_def, axis, x) for x in values(axes_def, axis))
    for counts, n in usage.values():
        if n:
            w /= 1 + counts[axis][v] / (expected * n)
    return w * (OFFERED_FACTOR if v in offered[axis] else 1)


def possible_combos(axes_def, fit):
    """Every compatible combination whose values all fit the subcategory (fit 3 or more);
    a value with base weight 0 is never drawn."""
    allowed = {a: [v for v in values(axes_def, a) if base_weight(axes_def, a, v) > 0
                   and (a not in FIT_AXES or fit.get(a, {}).get(v, 3) > 2)] for a in DRAW_ORDER}
    out = []

    def walk(combo, rest):
        if not rest:
            out.append(dict(combo))
            return
        for v in allowed[rest[0]]:
            combo[rest[0]] = v
            if not broken_rules(combo, axes_def["rules"]):
                walk(combo, rest[1:])
            del combo[rest[0]]

    walk({}, DRAW_ORDER)
    return out


def draw_combos(axes_def, fit, usage, offered, rng, k=OPTIONS, tries=50, possible=None):
    """Up to k different, compatible axis combinations. One value per axis in DRAW_ORDER, each
    weighted on its own, among the values that still lead to a possible combination (so a media
    stimulus isn't outnumbered by the many text-only combinations). `offered` ({axis: set}) is
    updated so later slots of the same subcategory prefer other values."""
    possible = possible_combos(axes_def, fit) if possible is None else possible
    combos = []
    for _ in range(tries):
        if len(combos) == k or not possible:
            break
        left, combo = possible, {}
        for a in DRAW_ORDER:
            ok = sorted({c[a] for c in left}, key=values(axes_def, a).index)
            combo[a] = rng.choices(ok, [value_weight(axes_def, a, v, fit, usage, offered) for v in ok])[0]
            left = [c for c in left if c[a] == combo[a]]
        if combo not in combos:
            combos.append({a: combo[a] for a in AXES})
    for c in combos:
        for a in AXES:
            offered[a].add(c[a])
    return combos
