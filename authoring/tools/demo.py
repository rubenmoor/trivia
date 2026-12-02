"""`qgen demo` (plan 174, decision 339): the demo's candidates from the source pool, then authoring/tools/demo.ts under Node
(D-60) sizes, picks or checks the list. No LLM.

Candidates: base, approved, translatable; every picked file in the media cache with a shippable licence (media.py
`licence_of`, as `trivia-media licenses`); no human spot check that didn't approve it. Per launch locale the question
plays when it is the source's locale or a playing translation (translations.plays) that no spot check turned down;
full = plays in all four, pending = some missing. Health has no per-question mark (batch level only, D-55)."""
import atomic  # authoring/tools/atomic.py
import json
import sys
from collections import Counter, defaultdict
from pathlib import Path

import categories  # authoring/tools/categories.py
import engine  # authoring/tools/engine.py
import media  # authoring/tools/media.py: licence_of
import media_cache  # authoring/tools/media_cache.py: cache_path
import translations  # authoring/tools/translations.py
from layout import AUTHORING, BUNDLES, REPO, SOURCE_POOL, SPOT_CHECKS, demo_list, demo_work

SCRIPT = AUTHORING / "tools" / "demo.ts"
MAX_SEATS = 5  # milestone 16: 4 pads + keyboard and mouse



def locales_of(bundle):
    """The demo's locales of a base bundle: its languages (decision 865: base, chinese-base)."""
    return next(b["languages"] for b in json.loads(BUNDLES.read_text())["bundles"] if b["id"] == bundle)


def load(path, default=None):
    return atomic.read_json(path, default)


def turned_down():
    """{locale or None: ids} a human spot check didn't approve (None: the source)."""
    out = defaultdict(set)
    for run, entry in (load(SPOT_CHECKS) or {}).items():
        for qid, it in (entry.get("items") or {}).items():
            if it.get("human") not in (None, "approved"):
                out[translations.run_locale(run)].add(qid)
    return out


def shippable(q):
    return (all(media_cache.cache_path(url).exists() for _, url in media_cache.picked(q))
            and all(v["verdict"] != "replace" for v in media.licence_of(q).values()))


def candidates(pool=None, bundle="base"):
    """([{id, subcategory, category, media, full, difficulty {locale: d}, missing [locales]}], shares) in source order;
    shares over the bundle's approved pool: per category, audio + video."""
    pool = pool or load(SOURCE_POOL)["questions"]
    locales = locales_of(bundle)
    cat_of = {s: c["slug"] for c in categories.load(bundle) for s in c["subcategories"]}
    by_locale = {l: {t["id"]: t for t in translations.load(l)["questions"]} for l in locales}
    down = turned_down()
    base = [q for q in pool if (q.get("bundle") or "base") == bundle and q["status"] == "approved"]
    out = []
    for q in base:
        if not translations.translatable(q) or q["id"] in down[None] or not shippable(q):
            continue
        diff, missing = {}, []
        for l in locales:
            t = by_locale[l].get(q["id"])
            if translations.source_locale(q) == l:
                diff[l] = q["difficulty"]
            elif t and translations.plays(t, q) and q["id"] not in down[l]:
                diff[l] = t["difficulty"]
            else:
                diff[l] = q["difficulty"]
                missing.append(l)
        out.append({"id": q["id"], "subcategory": q["subcategory"], "category": cat_of.get(q["subcategory"], "?"),
                    "media": q["media"].get("type"), "full": not missing, "difficulty": diff, "missing": missing})
    cats = Counter(cat_of.get(q["subcategory"], "?") for q in base)
    av = sum(q["media"].get("type") in ("audio", "video") for q in base)
    shares = {"categories": {c: n / len(base) for c, n in cats.items()}, "av": av / len(base) if base else 0}
    return out, shares


def run(cmd, cands, shares, bundle="base", **opts):
    return engine.node(SCRIPT, {"cmd": cmd, "bundle": bundle, "candidates": cands, "locales": list(locales_of(bundle)),
                                "shares": shares, **opts})


def mark(ok):
    return "pass" if ok else "**fail**"


def rows_md(rows, locales):
    """Configuration × locale: engine check (cards) and with the reserve."""
    by = defaultdict(dict)
    for r in rows:
        by[r["config"]][r["locale"]] = r
    out = ["| configuration | " + " | ".join(locales) + " |", "|---|" + "---|" * len(locales)]
    for config, per in by.items():
        cells = [f"{mark(r['engine'])} / {mark(r['reserve'])}" + (f" ({r['reserve_short']} short)" if r["reserve_short"] else "")
                 for r in (per[l] for l in locales)]
        out.append(f"| {config} | " + " | ".join(cells) + " |")
    return out


def sizes_md(rows, cands):
    full = sum(c["full"] for c in cands)
    out = [f"Candidates: {full} full, {len(cands) - full} pending (missing translations).", "",
           "| seats | list size | full | pending | binding configuration | unmet |", "|---|---|---|---|---|---|"]
    for r in rows:
        out.append(f"| {r['seats']} | {r['size']} | {r['full']} | {r['pending']} | {r['binding'] or '–'} | "
                   f"{', '.join(r['unmet']) or '–'} |")
    return out


def spread_md(res, shares, cands, locale):
    """Difficulty (first locale) vs. the age groups' level_weights, categories vs. the pool's shares, subcategories, media."""
    by_id = {c["id"]: c for c in cands}
    lst = [by_id[i] for i in res["ids"]]
    n = len(lst) or 1
    weights = Counter()
    for w in res["groups"].values():
        total = sum(w.values())
        for d, x in w.items():
            weights[int(d)] += x / total / len(res["groups"])
    diff = Counter(c["difficulty"][locale] for c in lst)
    out = [f"### Difficulty ({locale})", "", "| difficulty | listed | target |", "|---|---|---|"]
    out += [f"| {d} | {diff[d]} | {weights[d] * n:.0f} |" for d in sorted(set(diff) | set(weights))]
    cats = Counter(c["category"] for c in lst)
    out += ["", "### Categories", "", "| category | listed | target |", "|---|---|---|"]
    out += [f"| {c} | {cats[c]} | {s * n:.0f} |" for c, s in sorted(shares["categories"].items(), key=lambda x: -x[1])]
    subs = Counter(c["subcategory"] for c in lst)
    all_subs = {c["subcategory"] for c in cands}
    out += ["", f"Subcategories: {len(subs)} of {len(all_subs)} with candidates; at most {max(subs.values(), default=0)} per subcategory."]
    kinds = Counter(c["media"] or "none" for c in lst)
    out += ["", "### Media", "", f"Listed: {', '.join(f'{k} {v}' for k, v in sorted(kinds.items()))}; "
            f"audio + video target {shares['av'] * n:.1f} (the approved base pool's share)."]
    return out


def propose(seats, bundle="base"):
    cands, shares = candidates(bundle=bundle)
    res = run("propose", cands, shares, bundle, seats=seats)
    DEMO_WORK = demo_work(bundle)
    locales = locales_of(bundle)
    by_id = {c["id"]: c for c in cands}
    DEMO_WORK.mkdir(parents=True, exist_ok=True)
    proposal = {"version": 1, "seats": seats, "ids": res["ids"],
                "questions": {i: {"subcategory": by_id[i]["subcategory"], "difficulty": by_id[i]["difficulty"],
                                  "media": by_id[i]["media"], "full": by_id[i]["full"]} for i in res["ids"]}}
    (DEMO_WORK / "proposal.json").write_text(json.dumps(proposal, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    pending = defaultdict(list)
    for i in res["ids"]:
        for l in by_id[i]["missing"]:
            pending[l].append(i)
    rv = res["reserve"]
    md = [f"# Demo list proposal ({bundle}): {res['size']} questions, up to {seats} seat(s)", "",
          f"{res['full']} full, {res['pending']} pending (missing translations). Binding configuration: {res['binding'] or '–'}.",
          f"Unmet (not enough candidates): {', '.join(res['unmet']) or 'none'}.", "",
          f"Reserve: {rv['cards']} cards + R = {rv['r']} at one level (jokers, «Cambiar pregunta»); timed: R = 0, "
          f"sudden death {rv['sudden_death_rounds']} rounds of every seat at the last level.", "",
          "## Configurations", "", "Engine check (cards) / with the reserve, per locale.", "", *rows_md(res["rows"], locales), "",
          "## «Bájale»", "", "Listed questions with an easier one of their subcategory in the list: "
          + ", ".join(f"{l} {100 * s:.0f} %" for l, s in res["easier"].items()) + ".", "",
          "## Spread", "", *spread_md(res, shares, cands, locales[0]), "",
          "## Pending translations", ""]
    md += [f"- {l}: {len(ids)}: {', '.join(ids)}" for l, ids in pending.items()] or ["- none"]
    md += ["", "## Added per configuration", ""] + [f"- {k}: {v}" for k, v in sorted(res["added"].items(), key=lambda x: -x[1])]
    (DEMO_WORK / "proposal.md").write_text("\n".join(md) + "\n", encoding="utf-8")
    print("\n".join(md[:5]))
    print(f"wrote {(DEMO_WORK / 'proposal.json').relative_to(REPO)} and {(DEMO_WORK / 'proposal.md').relative_to(REPO)}")
    return 0 if not res["unmet"] else 1


def problems(doc, pool=None, bundle="base"):
    """(errors, warnings, report lines) for a list: ids that aren't candidates (error); pending ones, failing configurations (warnings until the list is complete, decision 394)."""
    cands, shares = candidates(pool, bundle)
    known = {c["id"]: c for c in cands}
    gone = [i for i in doc["ids"] if i not in known]
    pending = [i for i in doc["ids"] if i in known and not known[i]["full"]]
    seats = doc.get("seats") or 1
    res = run("check", cands, shares, bundle, seats=seats, ids=doc["ids"])
    failing = [r for r in res["rows"] if not r["reserve"]]
    errors, warnings, lines = [], [], [f"{res['size']} listed candidate(s), {len(pending)} pending, up to {seats} seat(s)"]
    if gone:
        errors.append(f"no longer candidates: {', '.join(gone)}")
    for r in failing:
        warnings.append(f"fails: {r['config']} ({r['locale']}): engine {mark(r['engine'])}, reserve {r['reserve_short']} short")
    if pending:
        warnings.append(f"{len(pending)} listed id(s) with missing translations: {', '.join(pending)}")
    return errors, warnings, lines


def check(path, bundle="base"):
    """Exit 1 when an id is no candidate any more; failing configurations and pending ids only warn (decision 394)."""
    doc = load(path)
    if doc is None:
        print(f"{path}: no demo list")
        return 1
    errors, warnings, lines = problems(doc, None, bundle)
    print(f"{path}: {lines[0]}")
    for m in [*errors, *warnings]:
        print(m)
    print("FAIL" if errors else "OK")
    return 1 if errors else 0


def replace(bundle="base"):
    """Propose the nearest full candidate for every listed id that is no candidate any more (decision 339): same
    subcategory first, nearest difficulty, same media kind, the check still passing. Writes work/demo/replacement.{json,md};
    the developer approves, then its ids become demo.json's."""
    DEMO_WORK, DEMO_LIST = demo_work(bundle), demo_list(bundle)
    doc = load(DEMO_LIST)
    if doc is None:
        print(f"{DEMO_LIST}: no demo list")
        return 1
    pool = load(SOURCE_POOL)["questions"]
    cands, shares = candidates(pool, bundle)
    known = {c["id"]: c for c in cands}
    src = {q["id"]: q for q in pool}
    seats = doc.get("seats") or 1
    first = locales_of(bundle)[0]
    ids = list(doc["ids"])
    gone = [i for i in ids if i not in known]
    taken, swaps, left = set(ids), {}, []
    for old in gone:
        q = src.get(old)
        if q is None:
            left.append(old)
            continue
        key = lambda c: (c["subcategory"] != q["subcategory"], abs(c["difficulty"][first] - q["difficulty"]),
                         c["media"] != q["media"].get("type"), c["id"])
        for c in sorted((c for c in cands if c["full"] and c["id"] not in taken), key=key):
            trial = sorted({*ids, c["id"]} - {old})
            if all(r["reserve"] for r in run("check", cands, shares, bundle, seats=seats, ids=trial)["rows"]):
                swaps[old] = c["id"]
                taken.add(c["id"])
                ids = trial
                break
        else:
            left.append(old)
    DEMO_WORK.mkdir(parents=True, exist_ok=True)
    out = {"version": 1, "seats": seats, "ids": sorted(ids), "approved": "", "replaced": swaps, "unreplaced": left}
    (DEMO_WORK / "replacement.json").write_text(json.dumps(out, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    md = [f"# Demo list replacements: {len(swaps)} of {len(gone)}", "",
          *[f"- {o} ({src[o]['subcategory']}, d{src[o]['difficulty']}) → {n} ({known[n]['subcategory']}, "
            f"d{known[n]['difficulty'][first]}, {known[n]['media'] or 'no media'})" for o, n in swaps.items() if o in src],
          *[f"- {i}: no replacement" for i in left]]
    (DEMO_WORK / "replacement.md").write_text("\n".join(md) + "\n", encoding="utf-8")
    print("\n".join(md))
    print(f"wrote {(DEMO_WORK / 'replacement.json').relative_to(REPO)}: after approval its ids replace demo.json's")
    return 1 if left else 0


def sizes(bundle="base"):
    cands, shares = candidates(bundle=bundle)
    rows = run("sizes", cands, shares, bundle, max_seats=MAX_SEATS)
    print("\n".join(sizes_md(rows, cands)))
    return 0


def main(args):
    bundle = args.bundle
    if args.sizes:
        sys.exit(sizes(bundle))
    if args.replace:
        sys.exit(replace(bundle))
    if args.propose:
        sys.exit(propose(args.seats, bundle))
    sys.exit(check(Path(args.check) if args.check else demo_list(bundle), bundle))
