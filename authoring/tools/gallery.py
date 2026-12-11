#!/usr/bin/env python3
"""trivia-gallery (plan 100, decision 115): every screen and dialog in every UI language, with each text's catalog key.

The built client on the Node dev server (`npm run serve -w app/client`, a temp save dir, never state/), driven by
nixpkgs Playwright (1920×1080, `--size WxH`) with the desktop bridge stubbed (valid Steam user, mods, telemetry, reports).
`?gallery` makes `t()` record rendered text → key (lib/i18n.ts); each shot's visible texts are matched against it.
Output: <locale>/<shot>.png and manifest.json in work/gallery/ ($TRIVIA_WORK/gallery/ if set; merged on --locale/--only runs);
`--demo` (or `TRIVIA_DEMO=1`, plan 176): the demo client (dist-demo), the demo's own shot set (`--list --demo`) in the locales
with a demo pool, into work/gallery-demo/ (sets/ and manifest.json there; PLACEHOLDER texts seen on its shots are listed
in the manifest);
another size writes <locale>@<W>x<H>/ and a manifest entry of that name.
Review set (task 1581): `--set task-<id> --only …` shoots into sets/<name>/<entry>/ and sets/<name>.json (the manifest's
shape plus name, note, shots; overwritten), for /gallery?set=<name>; the full gallery stays untouched.

Usage: trivia-gallery [--demo] [--locale en,es,es-ES,de] [--only <shot>[,<shot>…]] [--size WxH[,WxH…]] [--list] [--visible]
       trivia-gallery --set task-<id> --only <shot>[,<shot>…] [--note <text>] [--locale …] [--size …]
"""
import argparse
import datetime
import json
import os
import re
import shutil
import signal
import socket
import subprocess
import sys
import tempfile
import time
import urllib.request
from pathlib import Path

import layout  # authoring/tools/layout.py

REPO = Path(__file__).resolve().parent.parent.parent
CLIENT = REPO / "app" / "client"
DATA = REPO / "app" / "data"
DEMO = os.environ.get("TRIVIA_DEMO") == "1" or "--demo" in sys.argv  # plan 173: the demo client, dist-demo
if DEMO:
    os.environ["TRIVIA_DEMO"] = "1"  # the build, the server and the saves script read it
DIST = "dist-demo" if DEMO else "dist"
OUT = layout.GALLERY_DEMO if DEMO else layout.GALLERY  # honours TRIVIA_WORK
LOCALES = ["en", "es", "es-ES", "de", "zh-Hans", "zh-Hant"]
DEMO_LOCALES = [x for x in LOCALES if layout.DEMO_POOL(x).exists()]  # decision 339: the demo's pools
DEFAULT_SIZE = (1920, 1080)

# Sample mods (plan 118): every kind, state and warning the Mods screen shows; ~20 rows.
LONG = ("Preguntas de la abuela: historia, cocina y refranes de toda la vida, con fotos del álbum familiar "
        "y una categoría extra de canciones de cuna")


def mod(i, **kw):
    row = {
        "id": f"mod-{i}", "name": f"Sample mod {i}", "version": "1.0.0", "game": None, "description": None,
        "source": "workshop", "publishedFileId": f"33000000{i:02d}", "kind": ["bundle"], "languages": [],
        "on": False, "active": False, "position": i, "state": "off", "warnings": [], "error": None, "dir": None,
    }
    row.update(kw)
    return row


def sample_mods():
    on = {"on": True, "active": True, "state": "loaded"}
    rows = [
        mod(0, name=LONG, description=LONG + ". " + LONG + ".", source="local", publishedFileId=None, dir="abuela",
            languages=["es", "en"], **on),
        mod(1, name="Neon Theme", kind=["theme"], **on),
        mod(2, name="Party Timer", kind=["code"], warnings=["needs_update"], **on),
        mod(3, name="Space Trivia", kind=["conversion"], warnings=["workshop_id_mismatch"], languages=["de"]),
        mod(4, name="Old Mod", game="0.9.0", warnings=["game_version", "unknown_key"], kind=["bundle", "theme"]),
        mod(5, name="Turned On", on=True, active=False, state="loaded"),
        mod(6, name="Turned Off", on=False, active=True, state="off"),
        mod(7, id=None, name=None, version=None, position=None, state="invalid", source="local",
            publishedFileId=None, dir="broken-mod", error={"code": "bad_field", "field": "kind"}),
        mod(8, id=None, name=None, version=None, kind=[], position=None, state="downloading"),
        mod(9, name="Hidden by Steam", state="disabled", position=None),
    ]
    rows += [mod(i, name=f"Quiz Pack {i}", languages=["en"]) for i in range(10, 21)]
    return rows


# Shell stub (init script): the dev shim's save methods win, everything else is ours (no `devServer`: quit shows).
STUB = """
(() => {
  const cfg = __CFG__;
  const no = (v) => () => Promise.resolve(v);
  let telemetry = { available: true, consent: cfg.consent };
  const list = cfg.mods;
  const copy = () => Promise.resolve(structuredClone(list));
  const stub = {
    desktop: true,
    muted: true,
    isFullscreen: no(false),
    setFullscreen: no(undefined),
    onFullscreen: () => () => {},
    quit: no(undefined),
    loadSave: no(null),
    writeSave: no(undefined),
    backupSave: no(""),
    steam: {
      available: true, user: true, dev: true,
      steamId: no("76561190000000001"), language: no(null), overlay: { enabled: no(true) },
      showTextInput: no(false), inputTypes: no(null), setPresence: no(undefined), unlock: no(true),
    },
    telemetry: {
      state: () => Promise.resolve({ ...telemetry }),
      setConsent: (yes) => ((telemetry = { ...telemetry, consent: yes }), Promise.resolve({ ...telemetry })),
      load: no(null),
      record: no(undefined),
    },
    report: { available: no(true), send: no({ ok: true, id: 1 }) },
    mods: list && {
      list: copy,
      set: (order) => {
        for (const o of order) { const m = list.mods.find((x) => x.id === o.id); if (m) m.on = o.on; }
        return copy();
      },
      notice: () => ((list.notice = true), copy()),
      restart: () => new Promise(() => {}),
      ready: no(undefined),
    },
  };
  Object.defineProperty(window, "triviaShell", {
    get: () => stub,
    set: (shim) => Object.assign(stub, { loadSave: shim.loadSave, writeSave: shim.writeSave, backupSave: shim.backupSave }),
  });
  (__PADS__)(cfg.pads); // fake_pads.js
  // A running session's seats bound (lib/seats.svelte.ts `trivia.seats.<game id>`), so the game doesn't ask for pads.
  if (cfg.bound) sessionStorage.setItem(`trivia.seats.${cfg.bound.id}`, JSON.stringify(cfg.bound.binding));
})();
""".replace("__PADS__", (Path(__file__).parent / "fake_pads.js").read_text(encoding="utf-8"))

# Visible text nodes and aria-label/title/placeholder, on top (not under a dialog's backdrop), in the viewport.
TEXTS = """
() => {
  const norm = (s) => s.replace(/\\s+/g, " ").trim();
  const W = innerWidth, H = innerHeight;
  const box = (r) => [Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)];
  const onTop = (el, r) => {
    const x = Math.min(Math.max(r.left + r.width / 2, 0), W - 1), y = Math.min(Math.max(r.top + r.height / 2, 0), H - 1);
    const hit = document.elementFromPoint(x, y);
    return !hit || hit === el || el.contains(hit) || hit.contains(el);
  };
  const shown = (el, r) => r.width > 0 && r.height > 0 && r.right > 0 && r.bottom > 0 && r.left < W && r.top < H
    && el.checkVisibility({ opacityProperty: true, visibilityProperty: true }) && onTop(el, r);
  const out = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n; (n = walker.nextNode()); ) {
    const text = norm(n.data);
    const el = n.parentElement;
    if (!text || !el || el.closest("script, style, svg")) continue;
    const range = document.createRange();
    range.selectNodeContents(n);
    const r = range.getBoundingClientRect();
    if (shown(el, r)) out.push({ text, box: box(r), ...(el.closest("kbd") ? { kbd: true } : {}) });
  }
  for (const el of document.querySelectorAll("[aria-label], [title], [placeholder]")) {
    const r = el.getBoundingClientRect();
    if (!shown(el, r)) continue;
    for (const attr of ["aria-label", "title", "placeholder"]) {
      const v = norm(el.getAttribute(attr) ?? "");
      if (v && !out.some((o) => o.text === v && o.attr)) out.push({ text: v, box: box(r), attr });
    }
  }
  return { items: out, keys: window.__galleryKeys ?? {} };
}
"""

LETTER = re.compile(r"[^\W\d_]")


def norm(s):
    return re.sub(r"\s+", " ", s).strip()


def data_strings(players):
    """Content, not catalog: every string in app/data's JSON (questions, names) and the built credits, players, mods,
    endonyms, locale codes."""
    out = {*players, *LOCALES}

    def walk(v):
        if isinstance(v, str):
            out.add(norm(v))
        elif isinstance(v, dict):
            for x in v.values():
                walk(x)
        elif isinstance(v, list):
            for x in v:
                walk(x)

    for f in [*DATA.rglob("*.json"), CLIENT / DIST / "credits.json"]:
        walk(json.loads(f.read_text(encoding="utf-8")))
    walk(sample_mods())
    i18n = (CLIENT / "src" / "lib" / "i18n.ts").read_text(encoding="utf-8")
    block = re.search(r"const ENDONYMS[^{]*\{(.*?)\};", i18n, re.S)
    out.update(re.findall(r':\s*"([^"]+)"', block.group(1)) if block else [])
    return out


SEPARATOR = re.compile(r"\s*(?:·|:\s|,\s)\s*")


def spans(text):
    """Runs of separator-joined parts, longest first: content like a mod name may hold separators itself."""
    cuts = [0, *(x for m in SEPARATOR.finditer(text) for x in m.span()), len(text)]
    starts, ends = cuts[0::2], cuts[1::2]
    runs = {text[a:b] for i, a in enumerate(starts) for b in ends[i:]}
    return sorted((r for r in runs if r), key=len, reverse=True)


def match(items, keys, data):
    """Per item: `keys` (exact, else catalog texts inside it), `glyph` (key caps, answer letters), `data` (content),
    `unmatched` (the rest with letters: a literal, or a text the trace missed)."""
    index = {}
    for text, ks in keys.items():
        index.setdefault(norm(text), [])
        index[norm(text)] += [k for k in ks if k not in index[norm(text)]]
    parts = sorted((t for t in index if len(t) >= 2 and LETTER.search(t)), key=len, reverse=True)

    def inside(text, found):
        """Catalog texts inside `text` added to `found`; the rest."""
        for p in parts:
            if p in text:
                text, n = re.subn(rf"(?<!\w){re.escape(p)}(?!\w)", " ", text)
                if n:
                    found += [k for k in index[p] if k not in found]
        return norm(text)

    for it in items:
        text = it["text"]
        if text in index:
            it["keys"] = index[text]
        elif it.pop("kbd", False) or len(text) == 1:
            it["glyph"] = True
        elif text in data or re.fullmatch(r"PLACEHOLDER\(\d+\)", text):  # a PLACEHOLDER mark isn't catalog text
            it["data"] = True
        else:
            rest = text
            for seg in spans(text):
                if seg in data and LETTER.search(seg):
                    rest = rest.replace(seg, " ", 1)
            found = []
            left = [x.strip(" :·,.") for x in SEPARATOR.split(inside(rest, found))]
            left = [x for x in left if LETTER.search(x) and x not in data]
            if found:
                it["keys"] = found
            if left:
                it["unmatched"] = " … ".join(left)
            elif not found:
                it["data"] = True
    return items


def free_port():
    with socket.socket() as s:
        s.bind(("127.0.0.1", 0))
        return s.getsockname()[1]


def build_if_stale():
    dist = CLIENT / DIST / "index.html"
    inputs = [CLIENT / "index.html", CLIENT / "vite.config.ts", CLIENT / "credits.ts", REPO / "app" / "desktop" / "package.json",
              *(CLIENT / "src").rglob("*"), *(CLIENT / "public").rglob("*")]
    newest = max(f.stat().st_mtime for f in inputs if f.is_file())
    if dist.exists() and dist.stat().st_mtime >= newest:
        return
    print(f"gallery: client stale, npm run build ({DIST})", flush=True)
    subprocess.run(["npm", "run", "build", *(["-w", "app/client"] if DEMO else [])], cwd=REPO, check=True, stdout=subprocess.DEVNULL)


class Server:
    """`vite preview` with the dev server's plugin on a temp save dir; stopped by its process group (npm → sh → vite)."""

    def __init__(self):
        self.port = free_port()
        self.log = tempfile.TemporaryFile()
        self.save_dir = Path(tempfile.mkdtemp(prefix="trivia-gallery-"))
        env = {**os.environ, "TRIVIA_SAVE_DIR": str(self.save_dir), "TRIVIA_MUTE": "1"}
        self.proc = subprocess.Popen(["npm", "run", "serve", "-w", "app/client", "--", "--port", str(self.port)],
                                     cwd=REPO, env=env, stdout=self.log, stderr=subprocess.STDOUT, start_new_session=True)
        self.url = f"http://localhost:{self.port}"
        for _ in range(150):
            if self.proc.poll() is not None:
                break
            try:
                urllib.request.urlopen(self.url, timeout=1).close()
                return
            except OSError:
                time.sleep(0.2)
        self.stop()
        self.log.seek(0)
        sys.exit(f"gallery: dev server didn't start:\n{self.log.read().decode(errors='replace')}")

    def stop(self):
        if self.proc.poll() is None:
            os.killpg(self.proc.pid, signal.SIGTERM)
            self.proc.wait(10)
        shutil.rmtree(self.save_dir, ignore_errors=True)


class Run:
    """One UI language: scenes (a save, a stub config, a fresh page) and shots."""

    def __init__(self, browser, server, ui, size, demo, data, only, manifest, dest):
        self.browser, self.server, self.save, self.ui = browser, server, server.save_dir / "game.json", ui
        self.size = size
        self.name = ui if size == DEFAULT_SIZE else f"{ui}@{size[0]}x{size[1]}"  # directory and manifest key
        self.saves, self.meta, self.data, self.only, self.manifest = demo["saves"], demo["meta"], data, only, manifest
        self.shots = manifest.setdefault("locales", {}).setdefault(self.name, {})
        self.context = self.page = None
        self.dir = dest / self.name
        self.dir.mkdir(parents=True, exist_ok=True)

    def scene(self, save="base", *, raw=None, consent=False, mods="held", ready="main .start", pads=None, bound=False,
              at=None):
        """A fresh page on `save` (None: no save file). `mods`: a list config, or None (no mods bridge). `pads`: the
        connected pads' count (ids alternate Xbox, PlayStation); `bound`: the save's session seats bound to their devices;
        `at`: the page clock fixed at the save's `now` + `at` s (timers still run)."""
        if self.context:
            self.context.close()
        if raw is not None:
            self.save.write_text(raw)
        elif save is None:
            self.save.unlink(missing_ok=True)
        else:
            self.save.write_text(json.dumps(self.saves[save]))
        lists = {
            "held": {"mods": sample_mods(), "notice": False, "noMods": False, "safeStart": None, "validUser": True},
            "crashed": {"mods": sample_mods(), "notice": True, "noMods": True, "validUser": False,
                        "safeStart": {"reason": "crashed", "mods": ["mod-0", "mod-2"]}},
            "empty": {"mods": [], "notice": True, "noMods": True, "safeStart": {"reason": "flag"}, "validUser": True},
        }
        cfg = {"consent": consent, "mods": lists[mods] if mods else None,
               "pads": [None] * pads if pads else None,
               "bound": {"id": self.meta[save]["id"], "binding": self.meta[save]["bound"]} if bound else None}
        self.context = self.browser.new_context(viewport={"width": self.size[0], "height": self.size[1]}, device_scale_factor=1, locale=self.ui)
        self.context.add_init_script(STUB.replace("__CFG__", json.dumps(cfg)))
        if at is not None:
            self.clock(save, at)
        self.page = self.context.new_page()
        self.page.goto(f"{self.server.url}/?gallery")
        if ready:
            self.wait(ready)
        self.settle(1.2)
        return self.page

    def clock(self, save, at):
        """Date.now() fixed at `save`'s `now` (epoch ms) + `at` s; Playwright takes seconds."""
        self.context.clock.set_fixed_time(self.meta[save]["now"] / 1000 + at)

    def wait(self, selector, timeout=20000):
        self.page.wait_for_selector(selector, state="visible", timeout=timeout)

    def settle(self, s=0.8):
        time.sleep(s)

    def text(self, key):
        """The rendered text of a catalog key on this page (traced by `?gallery`)."""
        keys = self.page.evaluate("() => window.__galleryKeys ?? {}")
        texts = [t for t, ks in keys.items() if key in ks]
        if not texts:
            raise RuntimeError(f"{key}: not rendered yet")
        return max(texts, key=len)

    def click(self, selector):
        self.page.locator(selector).first.click(force=True)  # breathing buttons are never "stable"

    def click_key(self, key, within=""):
        """The visible button whose text holds the key's text."""
        self.page.locator(f"{within} button:visible", has_text=self.text(key)).first.click(force=True)

    def key(self, name):
        self.page.keyboard.press(name)

    def pad(self, button, pad=0):
        self.page.evaluate(f"window.__press({button}, {pad})")

    def menu(self):
        self.key("Escape")
        self.wait(".overlay .menu")
        self.settle(0.6)

    def answer(self, index, final=True):
        self.click(f".answers .answer:nth-child({index + 1})")
        if final:
            self.wait(".final-button.ready", 10000)
            self.settle(0.3)
            self.click(".final-button.ready")

    def shot(self, name):
        if self.only and name not in self.only:
            return
        self.settle(0.4)
        path = self.dir / f"{name}.png"
        self.page.screenshot(path=str(path))
        found = self.page.evaluate(TEXTS)
        items = match(found["items"], found["keys"], self.data)
        self.shots[name] = {"file": str(path.relative_to(OUT)), "items": items,
                            "unmatched": sorted({i["unmatched"] for i in items if "unmatched" in i})}
        if DEMO:  # no PLACEHOLDER on a demo screen (plan 176)
            for text in sorted({i["text"] for i in items if "PLACEHOLDER(" in i["text"]}):
                rows = self.manifest.setdefault("placeholders", [])
                row = next((x for x in rows if x["text"] == text), None) or rows.append({"text": text, "shots": []}) or rows[-1]
                row["shots"] = sorted({*row["shots"], f"{self.name}/{name}"})
        print(f"  {self.name}/{name}: {sum(1 for i in items if 'keys' in i)} keyed, {len(self.shots[name]['unmatched'])} unmatched",
              flush=True)

    def close(self):
        if self.context:
            self.context.close()


# The walk -------------------------------------------------------------------------------------------------------------
# (shots, step): a step runs when one of its shots is wanted.

def first_start(r):
    r.scene(None, consent=None, ready="main .language .option")
    r.shot("language")
    r.click(".language .option.current")
    r.wait("main .consent .option")
    r.settle(1)
    r.shot("consent")


def start(r):
    r.scene("base")
    r.shot("start")
    r.click('[data-focus-id="language"]')
    r.wait("main .language .option")
    r.settle(1)
    r.shot("language-from-start")
    r.scene("table")
    r.shot("start-resume")
    r.scene(raw="{ not json", ready="main .language .option")  # moved to a backup: a fresh save asks first
    r.click(".language .option.current")
    r.wait('[data-focus-id="notice"]')
    r.settle(1)
    r.shot("start-save-notice")


def player(r):
    r.scene("base")
    to_player(r)
    r.settle(2.5)
    r.shot("player")
    r.key("ArrowDown")  # the ring: the selected name, then the badges button; no chip changes (decision 671)
    r.key("ArrowDown")
    r.settle(0.6)
    r.shot("player-nav")
    r.click(".player .delete")
    r.wait(".player .dialog")
    r.settle(0.6)
    r.shot("player-delete")
    r.key("ArrowRight")  # the ring onto «Sí, borrar»; its Enter chip is there either way
    r.settle(0.6)
    r.shot("player-delete-confirm")
    r.key("Escape")
    r.settle(0.6)
    r.click("#new-player")
    r.pad(3)  # Y writes (task 2119)
    r.wait(".backdrop .candy")
    r.settle(0.8)
    r.shot("letter-picker")


def career(r):
    """The badge page of the first player: some badges, all, career off (plan 197)."""
    for save, name in (("career", "career"), ("career-full", "career-full"), ("career-off", "career-off")):
        r.scene(save)
        to_player(r)
        r.click(".player .badges")
        r.wait(".career")
        r.settle(1)
        r.shot(name)


def celebration(r):
    """New badges after the game's end screen (task 1990): one, many (frozen after 5), a session's second page."""
    for name in ("career-new", "career-new-many"):
        if r.only and name not in r.only:
            continue
        on_question(r, name)
        if name == "career-new-many":
            r.page.evaluate("window.__galleryReveal = 5")
        r.answer(r.meta[name]["right"])
        r.wait("main .result.victory", 40000)
        r.settle(1.5)
        r.click("main .result.victory [data-focus-default]")
        r.wait(".career.after .badge.landed", 10000)
        r.settle(5 if name == "career-new-many" else 2.5)
        r.shot(name)
    if r.only and "career-new-session" not in r.only:
        return
    rr_question(r, "career-new-session")
    r.answer(r.meta["career-new-session"]["right"])
    r.wait("main .result.victory", 40000)
    r.settle(1.5)
    r.click("main .result.victory [data-focus-default]")
    r.wait(".career.after.done", 15000)
    r.settle(0.8)
    r.click('.career.after [data-focus-id="next"]')
    r.wait(f".career.after h2:has-text('{r.meta['career-new-session']['third']}')", 10000)
    r.wait(".career.after.done", 15000)
    r.settle(1.5)
    r.shot("career-new-session")


def seguir(r, ready):
    """«Seguir» once the screen takes input, then `ready` (a selector of the next screen)."""
    r.wait('[data-focus-id="next"]:enabled')  # force-click ignores disabled (busy)
    r.click('[data-focus-id="next"]')
    r.wait(ready)
    r.settle(0.6)


def player_next(r, ready):
    """The Player screen (single player only): the first name, then `ready`."""
    r.wait(".name-button")
    r.settle(0.8)
    r.click('[data-focus-id="play"]')
    r.wait(ready)
    r.settle(0.6)


def to_player(r):
    """Start → Mode (kind, then the standard mode) → the Player screen."""
    r.click('[data-focus-id="main"]')
    r.wait('[data-focus-id="kind-single"]:enabled')
    seguir(r, '[data-focus-id="mode-gamemaster"]')
    seguir(r, ".name-button")


def choice(r):
    r.scene("base")
    r.click('[data-focus-id="main"]')
    r.wait('[data-focus-id="kind-single"]:enabled')
    r.settle(1.5)
    r.shot("mode-kind")
    seguir(r, '[data-focus-id="mode-gamemaster"]')
    r.settle(1)
    r.shot("mode-single")
    r.click('[data-focus-id="mode-gamemaster"]')
    r.click('[data-focus-id="next"]')
    player_next(r, ".config")
    r.settle(1.5)
    r.shot("choice-gamemaster")
    r.click('[data-focus-id="config-endless"]')  # the Endless switch on (decision 870)
    r.settle(0.8)
    r.shot("choice-gamemaster-endless")
    r.click('[data-focus-id="back"]')  # Choice → Player
    r.wait('.player [data-focus-id="back"]:enabled')
    r.settle(0.8)
    r.click('.player [data-focus-id="back"]')  # Player → Mode
    r.wait('[data-focus-id="mode-solo"]:enabled')
    r.click('[data-focus-id="mode-solo"]')
    r.click('[data-focus-id="next"]')
    player_next(r, '[data-focus-id="customize"]')
    r.settle(1.5)
    r.shot("choice-solo")
    r.click('[data-focus-id="customize"]')
    r.wait(".dialog")
    r.settle(0.8)
    r.shot("customize")
    r.key("Escape")
    r.settle(0.6)
    r.click('[data-focus-id="next"]')
    r.wait('[data-focus-id="start"]:enabled')
    r.settle(1.5)
    r.shot("bundles")
    r.click('[data-focus-id="start"]')
    r.wait(".bundles-screen .title.hello", 5000)
    r.settle(0.2)
    r.shot("greeting")


def to_bundles(r):
    """From Start: Mode, Mode again, Player, Choice, then Bundles."""
    r.click('[data-focus-id="main"]')
    r.wait('[data-focus-id="kind-single"]:enabled')
    r.settle(0.8)
    seguir(r, '[data-focus-id="mode-gamemaster"]')
    r.click('[data-focus-id="mode-gamemaster"]')
    r.click('[data-focus-id="next"]')
    player_next(r, ".config")
    seguir(r, ".bundles-screen")


def supply(r):
    if not r.only or "supply-notice" in r.only:
        r.scene("seen")
        to_bundles(r)
        r.wait('[data-focus-id="start"]:enabled')
        r.settle(1)
        r.click('[data-focus-id="start"]')
        r.wait('[data-focus-id="notice-play"]')
        r.settle(0.8)
        r.shot("supply-notice")
    for save, sel, name in (("short", ".supply", "bundles-supply-report"), ("blocked", ".error", "bundles-no-questions")):
        r.scene(save)
        to_bundles(r)
        r.wait(f".bundles-screen {sel}")
        r.settle(1.2)
        r.shot(name)


def skip_topics(r, names):
    """No theme bundle with questions in the data: the shots are listed as skipped, not failed (plan 185)."""
    for name in names:
        if not r.only or name in r.only:
            skipped = r.manifest.setdefault("skipped", [])
            if f"{r.name}/{name}" not in skipped:
                skipped.append(f"{r.name}/{name}")
            print(f"  {r.name}/{name}: skipped (no theme bundle)", flush=True)


def topics(r):
    names = ["bundles-topics", "cambiazo-topics", "splash-topic"]
    if "topics" not in r.saves:
        return skip_topics(r, names)
    if not r.only or "bundles-topics" in r.only:
        r.scene("topics-lost")
        to_bundles(r)
        r.settle(1)
        r.shot("bundles-topics")
    if not r.only or "cambiazo-topics" in r.only:
        on_question(r, "topics")
        r.click('.token[data-joker="category"]')
        r.settle(1)
        r.shot("cambiazo-topics")
    if not r.only or "splash-topic" in r.only:
        r.scene("topics")
        r.page.evaluate("window.__gallerySplash = {}")
        r.click('[data-focus-id="main"]')
        r.wait(".answers .answer")
        r.wait(".splash .category")
        r.settle(0.8)
        r.shot("splash-topic")


def table(r):
    r.scene("table")
    r.click('[data-focus-id="main"]')
    r.wait(".level .hint")
    r.settle(2)
    r.shot("level")
    r.click(".level .hint")
    r.wait(".cards .card")
    r.settle(2)
    r.shot("select")
    r.menu()
    r.click_key("overlay.settings", ".overlay")
    r.wait(".overlay .dialog")
    r.settle(1)
    r.shot("game-settings")


def on_question(r, save="question"):
    r.scene(save)
    r.click('[data-focus-id="main"]')
    r.wait(".answers .answer")
    r.settle(2.5)


def question(r):
    on_question(r)
    r.shot("question")
    r.click(".answers .answer:nth-child(1)")
    r.wait(".final-button.ready", 10000)
    r.settle(0.4)
    r.shot("question-locked")
    r.click(".answers .answer:nth-child(1)")  # unlock
    r.settle(0.5)
    r.click('.token[data-joker="hint"]')
    r.settle(0.6)
    r.shot("joker-hint-armed")
    r.click('.token[data-joker="hint"]')
    r.settle(3)
    r.shot("joker-hint")
    r.click('.token[data-joker="skip"]')
    r.settle(0.8)
    r.shot("joker-skip")
    r.key("Escape")
    r.settle(0.6)
    r.click('.token[data-joker="category"]')
    r.settle(0.8)
    r.shot("joker-category")
    r.key("Escape")
    r.settle(0.6)
    r.click('.token[data-joker="snipe"]')
    r.settle(0.8)
    r.shot("joker-snipe")
    on_question(r)
    r.click('.token[data-joker="easier"]')
    r.settle(0.4)
    r.click('.token[data-joker="easier"]')
    r.wait(".dial-spot", 8000)
    r.settle(1.2)
    r.shot("joker-easier")


ENTRANCES = ["slam", "pop", "slide", "drop", "letters"]  # SPLASH_ENTRANCES in question/splash.ts


def splash(r):
    # The splash frozen at its hold (window.__gallerySplash); the second shot on a long category and subcategory;
    # `entrance` freezes a forced entrance midway instead (question-splash-in-<id>); `backdrop` holds the dark
    # backdrop half faded (question-splash-fading).
    hold = "window.__gallerySplash = %s"
    for name, topic, save in [("question-splash", "{}", "question"),
                              ("question-splash-long", '{topic: {category: "inventions-and-technology", '
                               'subcategory: "consoles-and-game-companies"}}', "question"),
                              ("question-splash-fading", "{backdrop: 0.5}", "question"),
                              ("timed-splash", "{}", "timed-q"),
                              *[(f"question-splash-in-{e}", f'{{entrance: "{e}"}}', "question") for e in ENTRANCES]]:
        if r.only and name not in r.only:
            continue
        if name == "timed-splash":
            r.scene(save, pads=len(r.meta[save]["bound"]) - 1, bound=True, at=10)
            r.page.evaluate(hold % topic)
            r.click('[data-focus-id="main"]')
            r.wait(".timed-screen .answers .answer")
        else:
            r.scene(save)
            r.page.evaluate(hold % topic)
            r.click('[data-focus-id="main"]')
            r.wait(".answers .answer")
        r.wait(".splash .category")
        r.settle(0.8)
        r.shot(name)


def blurred(r):
    """Plan 214: the picture behind the question, blurred before the answer and sharp after (taken after the 0.8 s fade)."""
    for kind in ("decorative", "audio"):
        save = f"blurred-{kind}"
        if r.only and not {f"question-{kind}", f"question-{kind}-submitted"} & set(r.only):
            continue
        if save not in r.saves:
            continue
        on_question(r, save)
        r.shot(f"question-{kind}")
        r.answer(r.meta[save]["right"])
        r.wait(".final .waiting")
        r.settle(1.2)
        r.shot(f"question-{kind}-submitted")
    if "timed-blurred" in r.saves and (not r.only or {"timed-decorative", "timed-decorative-held"} & set(r.only)):
        timed_on(r, "timed-blurred", 10)
        r.shot("timed-decorative")
        r.pad(5, 1)  # Sofía's RB: the claim
        r.wait(".timed-screen .banner .ring")
        r.pad((3, 1, 2, 0)[r.meta["timed-blurred"]["right"]], 1)
        r.wait(".timed-screen .banner.result", 15000)
        r.settle(1.2)
        r.shot("timed-decorative-held")


def results(r):
    on_question(r, "solo")
    r.answer(r.meta["solo"]["right"])
    r.wait(".final .waiting")
    r.settle(0.5)
    r.shot("question-waiting")
    r.wait("main .result", 30000)
    r.settle(2.5)
    r.shot("correct")
    on_question(r, "solo")
    r.answer((r.meta["solo"]["right"] + 1) % 4)
    r.wait("main .result.wrong", 30000)
    r.settle(2.5)
    r.shot("wrong")
    on_question(r, "final")
    r.answer(r.meta["final"]["right"])
    r.wait("main .result.victory", 40000)
    r.settle(3.5)
    r.shot("victory")


def scores(r):
    """The career score after an answer (task 1993), frozen after the count: solo right and wrong, a session's seat, timed."""
    for name, save, right in (("correct-score", "solo-score", True), ("wrong-score", "solo-score", False)):
        if r.only and name not in r.only:
            continue
        on_question(r, save)
        r.answer(r.meta[save]["right"] if right else (r.meta[save]["right"] + 1) % 4)
        r.wait("main .result [data-score]", 30000)
        r.settle(2.5)
        r.shot(name)
    if not r.only or "session-correct-score" in r.only:
        rr_question(r, "coop-q-score")
        r.answer(r.meta["coop-q-score"]["right"])
        r.wait("main .result [data-score]", 30000)
        r.settle(2.5)
        r.shot("session-correct-score")
    if not r.only or "timed-score" in r.only:
        timed_on(r, "timed-q-score", 10)
        r.pad(5, 1)
        r.wait(".timed-screen .banner .ring")
        r.pad((3, 1, 2, 0)[r.meta["timed-q-score"]["right"]], 1)  # Sofía's pad: A △, B ○, C □, D ✕
        r.wait(".timed-screen .banner.result [data-score]", 15000)
        r.settle(1.2)  # the count's 1 s; the result banner stays 2.2 s
        r.shot("timed-score")


def ranks(r):
    """The career rank at a finished game (task 1994), frozen after the bar's move: solo win and loss, co-op win, a first rank."""
    for name, save, right in (("victory-rank", "final-rank", True), ("wrong-rank", "solo-rank", False), ("rank-first", "solo-rank-first", False)):
        if r.only and name not in r.only:
            continue
        on_question(r, save)
        r.answer(r.meta[save]["right"] if right else (r.meta[save]["right"] + 1) % 4)
        r.wait("main .result [data-rank]", 40000)
        r.settle(3.5)
        r.shot(name)
    if not r.only or "session-victory-rank" in r.only:
        rr_question(r, "coop-q12-rank")
        r.answer(r.meta["coop-q12-rank"]["right"])
        r.wait("main .result.victory [data-rank]", 40000)
        r.settle(3.5)
        r.shot("session-victory-rank")


def overlay(r):
    r.scene("base")
    r.menu()
    r.shot("menu-start")
    on_question(r, "solo")
    r.menu()
    r.shot("menu-solo")
    on_question(r)
    r.menu()
    r.shot("menu-gamemaster")
    r.click_key("overlay.skipAll", ".overlay")
    r.settle(0.4)
    r.shot("menu-confirm")
    r.click_key("overlay.goTo", ".overlay")
    r.wait(".overlay .dialog")
    r.settle(0.6)
    r.shot("goto")
    r.pad(3)  # Y writes
    r.settle(1)
    r.shot("goto-letter-picker")
    on_question(r)
    r.menu()
    r.click_key("credits.open", ".overlay")
    r.wait(".credits .scroller")
    r.settle(1.5)
    r.shot("credits")


def flags(r):
    on_question(r)
    r.click(".flag-button")
    r.wait(".backdrop .dialog")
    r.settle(0.6)
    r.shot("flag-dialog")
    on_question(r, "flags")
    r.menu()
    r.click_key("flag.list", ".overlay")
    r.wait(".flags .candy")
    r.settle(1)
    r.shot("flag-list")


ERROR_CODES = ["no_game", "no_question", "no_cards", "skip_not_question", "nothing_to_undo", "timed_no_jokers", "timed_only",
               "claim_taken", "claim_first", "not_your_claim", "not_shown", "not_expired", "already_paused", "not_paused",
               "server_error"]  # task 2490's error.* texts


def errors(r):
    """The corner error line has no trigger to walk: its texts, each in its own box at the line's width, on a question."""
    on_question(r)
    r.page.evaluate("""(codes) => {
      const box = document.createElement("div");
      box.style.cssText = "position:fixed;top:2vh;left:2vw;z-index:99;display:flex;flex-direction:column;gap:0.5vh";
      for (const c of codes) {
        const d = document.createElement("div");
        d.className = "error-box";
        d.style.maxWidth = "55vw";
        d.textContent = window.__galleryT("error." + c);
        box.append(d);
      }
      document.querySelector(".game").append(box);
    }""", ERROR_CODES)
    r.settle(0.5)
    r.shot("error-lines")


def mods(r):
    r.scene("base")
    r.click('[data-focus-id="mods"]')
    r.wait(".mods .list")
    r.settle(0.8)
    for _ in range(14):
        r.key("ArrowDown")
    r.settle(0.6)
    r.shot("mods")
    r.click(".mods li:not(.on) .row:not(.inert)")
    r.wait(".mods ~ .backdrop-dim .dialog, .backdrop-dim .dialog")
    r.settle(0.6)
    r.shot("mods-notice")
    r.scene("base", mods="crashed", ready=".mods .list")
    r.settle(0.6)
    r.shot("mods-crashed")
    r.scene("base", mods="empty")
    r.click('[data-focus-id="mods"]')
    r.wait(".mods .line")
    r.settle(0.6)
    r.shot("mods-empty")


def to_mode(r, save="base", pads=0):
    r.scene(save, pads=pads)
    r.click('[data-focus-id="main"]')
    r.wait('[data-focus-id="kind-multi"]:enabled')
    r.settle(0.8)


def pick_multi(r, mode, shots=False):
    """Kind step → «How do you play?» → «What's the goal?» → `mode` (a base mode or its `-endless`), then «Seguir»."""
    base = mode.removesuffix("-endless")
    r.click('[data-focus-id="kind-multi"]')
    seguir(r, f'[data-focus-id="mode-{base}"]')
    r.click(f'[data-focus-id="mode-{base}"]')
    r.settle(1.2)
    if shots:
        r.shot("mode-how")
    seguir(r, f'[data-focus-id="mode-{base}"]')
    r.click(f'[data-focus-id="mode-{mode}"]')
    r.settle(1.2)
    if shots:
        r.shot("mode-goal")


def to_join(r, mode, save="base", pads=0):
    to_mode(r, save, pads)
    pick_multi(r, mode)
    r.click('[data-focus-id="next"]')
    r.wait(".join .seat.open")
    r.settle(0.8)


def join_pads(r, n):
    """Pads 0..n-1 press A, one seat each."""
    for i in range(n):
        r.pad(0, i)
        r.wait(f'[data-focus-id="seat-name-{i}"]')


def name_seat(r, i):
    """Seat `i` takes the first known name still free."""
    r.click(f'[data-focus-id="seat-name-{i}"]')
    r.wait(".join-name, .backdrop .name-button")
    r.settle(0.5)
    r.click('.backdrop [data-focus-id="play"]')
    r.settle(0.4)


def type_key(r, key):
    r.wait(".kcap")
    r.page.keyboard.type(key)
    r.settle(0.4)


def greeting_timed(r):
    """A new timed session's «¡Hola, …!»: one name per line (task 2399), 2 and 8 seats."""
    for n in (2, 8):
        to_join(r, "timed", "crowd" if n > 2 else "base", pads=n)
        join_pads(r, n)
        for i in range(n):
            name_seat(r, i)
        seguir(r, '[data-focus-id^="group-"]')
        r.settle(0.6)
        seguir(r, ".bundles-screen")
        r.wait('[data-focus-id="start"]:enabled')
        r.settle(1)
        r.click('[data-focus-id="start"]')
        r.wait(".bundles-screen .title.hello", 5000)
        r.settle(0.9)
        r.shot(f"greeting-timed-{n}")


def rules(r):
    """The Rules screen of each mode, English text, on the first start of the mode (task 2462)."""
    for kind, mode in (("single", "solo"), ("single", "solo-endless"), ("single", "gamemaster"), ("multi", "rr-coop"), ("multi", "rr-coop-endless"),
                       ("multi", "rr-competitive"), ("multi", "rr-competitive-endless"), ("multi", "timed"),
                       ("multi", "timed-endless")):
        to_mode(r, "rules")
        if kind == "multi":
            pick_multi(r, mode)
        else:
            r.click(f'[data-focus-id="kind-{kind}"]')
            seguir(r, f'[data-focus-id="mode-{mode}"]')
            r.click(f'[data-focus-id="mode-{mode}"]')
        r.settle(1)
        r.click('[data-focus-id="next"]')
        r.wait(".rules")
        r.settle(1.5)
        r.shot(f"rules-{mode}")


def multiplayer(r):
    # Five seats: four pads (Xbox and PlayStation ids alternate) and keyboard and mouse.
    to_mode(r, pads=4)
    pick_multi(r, "rr-coop", shots=True)
    r.click('[data-focus-id="next"]')
    r.wait(".join .seat.open")
    r.settle(0.8)
    r.shot("join-empty")
    join_pads(r, 4)
    r.click('[data-focus-id="join-keyboard"]')
    r.wait('[data-focus-id="seat-name-4"]')
    for i in range(4):
        name_seat(r, i)
    r.click('[data-focus-id="seat-name-4"]')
    r.wait(".backdrop .name-button")
    r.settle(0.8)
    r.shot("join-name-picker")
    r.click('.backdrop [data-focus-id="play"]')
    r.settle(0.6)
    r.shot("join-5")
    seguir(r, '[data-focus-id^="group-"]')
    r.settle(1)
    r.shot("choice-rr-coop")
    seguir(r, ".bundles-screen")
    r.wait('[data-focus-id="start"]:enabled')
    r.settle(1)
    r.click('[data-focus-id="start"]')
    r.wait(".bundles-screen .title.hello", 5000)
    r.settle(0.2)
    r.shot("greeting-session")
    # Eight seats: the list scrolls.
    to_join(r, "rr-coop", "crowd", pads=8)
    join_pads(r, 8)
    for i in range(8):
        name_seat(r, i)
    r.shot("join-8")
    # Keyboard-only timed: three claim keys (one by click), the picker shows them taken.
    to_join(r, "timed")
    for i, key in enumerate("jqx"):  # letters no catalog binds on the Question screen
        r.click('[data-focus-id="join-keyboard"]')
        if i == 1:
            r.click(f'[data-focus-id="key-{key}"]')
        else:
            type_key(r, key)
        r.wait(f'[data-focus-id="seat-name-{i}"]')
    for i in (0, 1, 2):
        name_seat(r, i)
    r.click('[data-focus-id="join-keyboard"]')
    r.wait(".kcap")
    r.settle(0.4)
    r.shot("join-keyboard-timed")  # the picker: j, q, x taken, the Question keys disabled
    r.key("Escape")
    r.settle(0.5)
    seguir(r, '[data-focus-id^="group-"]')
    r.settle(1)
    r.shot("choice-timed")
    # Round-robin competitive: each seat its own age group; a short supply naming a seat.
    to_join(r, "rr-competitive", "short", pads=2)
    join_pads(r, 2)
    name_seat(r, 0)
    name_seat(r, 1)
    seguir(r, '[data-focus-id="config-seat-group-1"]')
    r.click('[data-focus-id="config-seat-group-1"] .step:last-child')
    r.click('[data-focus-id="config-seat-group-1"] .step:last-child')
    r.settle(0.6)
    r.shot("choice-rr-competitive")
    r.click('[data-focus-id="next"]')
    r.wait(".bundles-screen")
    r.settle(1.5)
    r.shot("bundles-session")


def in_session(r):
    r.scene("session", pads=2)
    r.shot("start-resume-session")
    for n in (2, 5, 8):  # task 2271: the resume chips at 2, 5 and 8 seats, one name very long
        r.scene(f"session-{n}", pads=n - 1, bound=True)
        r.shot(f"start-resume-session-{n}")
    r.scene("session", pads=2, bound=True)
    r.click('[data-focus-id="main"]')
    r.wait("main .level, main .select, main .question")
    r.settle(2)
    r.menu()
    r.shot("menu-session")
    # No binding: the turn seat's pad is gone, so its seat waits (decision 289).
    r.scene("session", pads=2)
    r.click('[data-focus-id="main"]')
    r.wait(".dialog[aria-labelledby='seat-lost-title']")
    r.settle(1.5)
    r.shot("seat-lost")


def rr_question(r, save):
    """The session's question on screen; the turn seat is keyboard and mouse, the others hold pads."""
    r.scene(save, pads=3, bound=True)
    r.click('[data-focus-id="main"]')
    r.wait(".answers .answer")
    r.settle(2.5)


def round_robin(r):
    for mode, save in (("rr-coop", "coop"), ("rr-competitive", "comp")):
        r.scene(save, pads=3, bound=True)
        r.click('[data-focus-id="main"]')
        r.wait(".level .hint")
        r.settle(2)
        r.shot(f"level-{mode}")
        if mode == "rr-coop":
            r.click(".level .hint")
            r.wait(".cards .card")
            r.settle(2)
            r.shot("select-rr-coop")
    rr_question(r, "coop-q")
    r.answer(r.meta["coop-q"]["right"])
    r.wait("main .result", 30000)
    r.settle(2.5)
    r.shot("correct-rr-coop")
    r.page.evaluate("window.__galleryTurn = {}")  # freezes the handover
    r.pad(0, 0)  # the next seat holds pad 0: it presses «Siguiente»
    r.wait(".turn-screen")
    r.settle(1.5)
    r.shot("turn-rr-coop")
    rr_question(r, "coop-q")
    r.answer((r.meta["coop-q"]["right"] + 1) % 4)
    r.wait("main .result.wrong", 30000)
    r.settle(2.5)
    r.shot("wrong-rr-coop")
    rr_question(r, "coop-q12")
    r.answer(r.meta["coop-q12"]["right"])
    r.wait("main .result.victory", 40000)
    r.settle(3.5)
    r.shot("victory-rr-coop")
    rr_question(r, "comp-q")
    r.answer(r.meta["comp-q"]["right"])
    r.wait("main .result", 30000)
    r.settle(2.5)
    r.page.evaluate("window.__galleryTower = {}")  # freezes the tower screen
    for pad in range(3):  # the next seat's pad presses «Siguiente»
        r.pad(0, pad)
    r.wait(".level .tower")
    r.settle(2)
    r.shot("tower-rr-competitive")
    rr_question(r, "comp-q")
    r.answer((r.meta["comp-q"]["right"] + 1) % 4)
    r.wait("main .result.wrong", 30000)
    r.settle(2.5)
    r.shot("wrong-rr-competitive")
    r.page.evaluate("window.__galleryTurn = {}")
    r.pad(0, 0)  # the next seat holds pad 0: it presses «Siguiente»
    r.wait(".turn-screen")
    r.settle(1.5)
    r.shot("turn-rr-competitive")
    rr_question(r, "comp-q12")
    r.answer(r.meta["comp-q12"]["right"])
    r.wait("main .result.victory", 40000)
    r.settle(3.5)
    r.shot("victory-rr-competitive")
    rr_question(r, "comp-last")
    r.answer((r.meta["comp-last"]["right"] + 1) % 4)
    r.wait("main .result.wrong", 30000)  # «Fuera», then «Seguir» to the winner
    r.settle(1.5)
    r.click('main [data-focus-default]')
    r.wait("main .result.victory", 40000)
    r.settle(3.5)
    r.shot("victory-last-standing")


def timed_on(r, save, at):
    """A timed scene with the page clock fixed at the save's `now` + `at` s: deadlines never pass on their own."""
    r.scene(save, pads=len(r.meta[save]["bound"]) - 1, bound=True, at=at)
    r.click('[data-focus-id="main"]')
    r.wait(".timed-screen .answers .answer")
    r.settle(2.5)


def endless_standings(r):
    """Endless rr-competitive after a question (task 2458): before an overtake, after it, and a tie."""
    for name, seed, frozen in (("endless-rank-before", [2, 3, 1], True), ("endless-rank-change", [2, 3, 1], False)):
        rr_question(r, "endless-q")
        r.page.evaluate(f"window.__galleryStandingsFrom = {seed}; window.__galleryStandingsPtsFrom = [2, 0, 5]; window.__galleryStandings = {str(frozen).lower()}")
        r.answer(r.meta["endless-q"]["right"])
        r.wait("main .result", 30000)
        r.settle(3)
        r.shot(name)
    rr_question(r, "endless-tie")
    r.answer((r.meta["endless-tie"]["right"] + 1) % 4)
    r.wait("main .result.wrong", 30000)
    r.settle(3)
    r.shot("endless-tie")


def timed(r):
    timed_on(r, "timed-q", 10)  # one hint (8 s), 20 s left
    r.shot("timed-question")
    r.pad(5, 1)  # Sofía's RB: claimed at +10 s, 6 s to answer
    r.wait(".timed-screen .banner .ring")
    r.settle(0.6)
    r.shot("timed-claimed")
    r.clock("timed-q", 13.5)  # 2.5 s left: «3», ticks and the red frame
    r.settle(0.6)
    r.shot("timed-claim-last")
    timed_on(r, "timed-q", 10)  # a hidden window pauses (decision 282): the veil without the Esc menu over it
    r.page.evaluate("""() => {
      Object.defineProperty(document, "hidden", { get: () => true, configurable: true });
      document.dispatchEvent(new Event("visibilitychange"));
    }""")
    r.wait(".timed-screen .veil")
    r.shot("timed-paused")
    timed_on(r, "timed-q", 29)
    r.clock("timed-q", 31)  # the client's expire settles it
    r.wait(".timed-screen .banner.result", 10000)
    r.shot("timed-time-up")
    r.wait("main .screen.round", 10000)  # Sofía's cracked heart (no answer this round), Max out
    r.settle(1.2)
    r.shot("timed-round")
    timed_on(r, "timed-idle", 10)
    r.clock("timed-idle", 31)  # the idle round's end: all hearts crack, the red frame
    r.wait("main .screen.round .red-frame", 10000)
    r.settle(1.5)
    r.shot("timed-idle-round")
    timed_on(r, "timed-heart", 10)
    r.shot("timed-last-heart")
    timed_on(r, "timed-risk", 10)
    r.shot("timed-all-at-risk")
    r.clock("timed-risk", 31)  # the round end takes all three last hearts
    r.wait("main .result.wrong", 30000)
    r.settle(2.5)
    r.shot("timed-nobody-wins")
    r.scene("timed-12", pads=1, bound=True, at=0)
    r.click('[data-focus-id="main"]')
    r.wait("main .screen.round")
    r.settle(0.6)  # before the 3-2-1 (FADE_MS + ROUND_HOLD_MS)
    r.shot("timed-sudden-death")
    timed_on(r, "timed-12-claim", 2)
    r.answer(r.meta["timed-12-claim"]["right"], final=False)
    r.wait("main .result.victory", 30000)
    r.settle(3.5)
    r.shot("victory-timed")


def timed_endless(r):
    """Endless simultaneous (task 2476): points on the strip, the standings after a right and a wrong answer, the round and the end."""
    timed_on(r, "timed-endless-q", 10)
    r.shot("timed-endless-question")
    pick = (3, 1, 2, 0)[r.meta["timed-endless-q"]["right"]]
    r.pad(5, 1)  # Sofía's RB
    r.wait(".timed-screen .banner .ring")
    r.pad(pick, 1)
    r.wait(".timed-screen .banner.result .rows", 15000)
    r.settle(3)
    r.shot("timed-endless-standings")
    timed_on(r, "timed-endless-q", 10)
    r.pad(5, 1)
    r.wait(".timed-screen .banner .ring")
    r.pad((pick + 1) % 4, 1)  # wrong: points lost, Sofía stays in
    r.wait(".timed-screen .banner.result .rows", 15000)
    r.settle(3)
    r.shot("timed-endless-wrong")
    timed_on(r, "timed-endless-heart", 10)
    r.shot("timed-endless-last-heart")
    r.clock("timed-endless-heart", 31)  # the round's end: Sofía's last heart goes
    r.wait(".timed-screen .banner.result .rows", 15000)
    r.pad(0, 1)  # any button goes on
    r.wait("main .screen.round", 15000)
    r.settle(1.2)
    r.shot("timed-endless-round")
    timed_on(r, "timed-endless-end", 10)
    r.clock("timed-endless-end", 31)  # Mateo's last heart goes: Luna is the last one in
    r.wait(".timed-screen .banner.result .rows", 15000)
    r.page.keyboard.press("Enter")  # Luna (keyboard) goes on: Mateo's drop-out, then her win
    r.wait("main .result.victory", 30000)
    r.settle(3.5)
    r.shot("timed-endless-end")
    timed_on(r, "timed-endless-risk", 10)
    r.clock("timed-endless-risk", 31)  # the round end takes all three last hearts
    r.wait(".timed-screen .banner.result", 15000)
    r.pad(0, 1)  # any button goes on
    r.wait("main .result.wrong", 30000)
    r.settle(2.5)
    r.shot("timed-endless-nobody-wins")


def timed_long(r):
    """Decision 774: the seat strip with one name at the cap, 4 and 8 seats; nobody wins and victory with 8."""
    timed_on(r, "timed-q-long", 10)
    r.shot("timed-question-long")
    timed_on(r, "timed-q8", 10)
    r.shot("timed-question-8")
    timed_on(r, "timed-risk8", 10)
    r.clock("timed-risk8", 31)  # the time-out takes the seven last hearts
    r.wait("main .result.wrong", 30000)
    r.settle(2.5)
    r.shot("timed-nobody-wins-8")
    timed_on(r, "timed-12-claim8", 2)
    r.answer(r.meta["timed-12-claim8"]["right"], final=False)
    r.wait("main .result.victory", 30000)
    r.settle(3.5)
    r.shot("victory-timed-8")


def demo_language(r):
    r.scene(None, consent=None, ready="main .language .option")  # no consent screen in the demo (decision 337)
    r.shot("language")


def demo_menu(r):
    r.scene("base")
    r.menu()
    r.shot("menu-start")


def demo_bundles(r):
    r.scene("base")
    to_bundles(r)
    r.wait('[data-focus-id="start"]:enabled')
    r.settle(1.5)
    r.shot("bundles")


# plan 176: the screens the demo changes, in the saves of gallery_saves.mjs's demo branch (no pack bundles).
DEMO_STEPS = [
    (["language"], demo_language),
    (["start", "start-resume", "start-save-notice"], start),
    (["menu-start"], demo_menu),
    (["bundles"], demo_bundles),
    (["game-settings", "level"], table),
]

STEPS = [
    (["language", "consent"], first_start),
    (["start", "language-from-start", "start-resume", "start-save-notice"], start),
    (["player", "player-nav", "player-delete", "player-delete-confirm", "letter-picker"], player),
    (["career", "career-full", "career-off"], career),
    (["career-new", "career-new-many", "career-new-session"], celebration),
    (["mode-kind", "mode-single", "choice-gamemaster", "choice-gamemaster-endless", "choice-solo", "customize", "bundles", "greeting"], choice),
    (["supply-notice", "bundles-supply-report", "bundles-no-questions"], supply),
    (["bundles-topics", "cambiazo-topics", "splash-topic"], topics),
    (["level", "select", "game-settings"], table),
    (["question", "question-locked", "joker-hint-armed", "joker-hint", "joker-skip", "joker-category", "joker-snipe",
      "joker-easier"], question),
    (["question-splash", "question-splash-long", "question-splash-fading", "timed-splash", *[f"question-splash-in-{e}" for e in ENTRANCES]], splash),
    (["question-decorative", "question-decorative-submitted", "question-audio", "question-audio-submitted",
      "timed-decorative", "timed-decorative-held"], blurred),
    (["question-waiting", "correct", "wrong", "victory"], results),
    (["correct-score", "wrong-score", "session-correct-score", "timed-score"], scores),
    (["victory-rank", "wrong-rank", "session-victory-rank", "rank-first"], ranks),
    (["menu-start", "menu-solo", "menu-gamemaster", "menu-confirm", "goto", "goto-letter-picker", "credits"], overlay),
    (["flag-dialog", "flag-list"], flags),
    (["error-lines"], errors),
    (["mods", "mods-notice", "mods-crashed", "mods-empty"], mods),
    (["mode-how", "mode-goal", "join-empty", "join-name-picker", "join-5", "greeting-session", "join-8", "join-keyboard-timed",
      "choice-rr-coop", "choice-timed", "choice-rr-competitive", "bundles-session"], multiplayer),
    (["rules-solo", "rules-solo-endless", "rules-gamemaster", "rules-rr-coop", "rules-rr-coop-endless", "rules-rr-competitive", "rules-rr-competitive-endless", "rules-timed", "rules-timed-endless"], rules),
    (["greeting-timed-2", "greeting-timed-8"], greeting_timed),
    (["start-resume-session", "start-resume-session-2", "start-resume-session-5", "start-resume-session-8", "menu-session", "seat-lost"], in_session),
    (["level-rr-coop", "select-rr-coop", "correct-rr-coop", "wrong-rr-coop", "victory-rr-coop", "level-rr-competitive",
      "turn-rr-coop", "tower-rr-competitive", "turn-rr-competitive", "wrong-rr-competitive", "victory-rr-competitive", "victory-last-standing"], round_robin),
    (["endless-rank-before", "endless-rank-change", "endless-tie"], endless_standings),
    (["timed-question", "timed-claimed", "timed-claim-last", "timed-paused", "timed-time-up", "timed-round",
      "timed-idle-round", "timed-last-heart", "timed-all-at-risk", "timed-nobody-wins", "timed-sudden-death", "victory-timed"], timed),
    (["timed-endless-question", "timed-endless-standings", "timed-endless-wrong", "timed-endless-last-heart", "timed-endless-round", "timed-endless-end", "timed-endless-nobody-wins"], timed_endless),
    (["timed-question-long", "timed-question-8", "timed-nobody-wins-8", "victory-timed-8"], timed_long),
]


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    ap.add_argument("--demo", action="store_true", help="the demo client and its shot set, into work/gallery-demo/")
    ap.add_argument("--locale", help="comma-separated UI languages (default: all, with --demo those with a demo pool)")
    ap.add_argument("--only", help="comma-separated shot names")
    ap.add_argument("--size", default="1920x1080", help="comma-separated viewports WxH (default 1920x1080)")
    ap.add_argument("--list", action="store_true", help="list the shot names")
    ap.add_argument("--set", help="review set task-<id>: only --only's shots, into sets/<name>/")
    ap.add_argument("--note", default="", help="the review set's note")
    ap.add_argument("--visible", action="store_true", help="a visible browser window")
    a = ap.parse_args()
    steps, all_locales = (DEMO_STEPS, DEMO_LOCALES) if DEMO else (STEPS, LOCALES)
    names = [n for shots, _ in steps for n in shots]
    if a.list:
        print("\n".join(names))
        return
    sizes = []
    for x in a.size.split(","):
        if not (m := re.fullmatch(r"(\d{3,4})x(\d{3,4})", x)):
            sys.exit(f"gallery: --size {x}: want WxH, e.g. 1280x800")
        sizes.append((int(m[1]), int(m[2])))
    if a.set and not (re.fullmatch(r"task-\d+", a.set) and a.only):
        sys.exit("gallery: --set task-<id> needs --only <shot>,…")
    locales = a.locale.split(",") if a.locale else all_locales
    only = set(a.only.split(",")) if a.only else set(names) if DEMO else None
    if bad := [x for x in locales if x not in all_locales] + sorted((only or set()) - set(names)):
        sys.exit(f"gallery: unknown {', '.join(bad)} (locales {', '.join(all_locales)}; --list for shots)")
    from playwright.sync_api import sync_playwright  # nixpkgs Playwright from the flake wrapper

    build_if_stale()
    dest = OUT / "sets" / a.set if a.set else OUT
    if a.set:
        shutil.rmtree(dest, ignore_errors=True)
    dest.mkdir(parents=True, exist_ok=True)
    manifest_file = dest.with_suffix(".json") if a.set else OUT / "manifest.json"
    manifest = json.loads(manifest_file.read_text(encoding="utf-8")) if manifest_file.exists() and not a.set else {}
    if a.set:
        manifest.update(name=a.set, note=a.note, shots=[n for n in names if n in only])
    commit = subprocess.run(["git", "rev-parse", "--short", "HEAD"], cwd=REPO, capture_output=True, text=True).stdout.strip()
    dirty = subprocess.run(["git", "status", "--porcelain"], cwd=REPO, capture_output=True, text=True).stdout.strip()
    manifest.update(run=datetime.datetime.now().isoformat(timespec="seconds"), commit=commit + ("-dirty" if dirty else ""))
    redone = {f"{ui if z == DEFAULT_SIZE else f'{ui}@{z[0]}x{z[1]}'}/{n}" for z in sizes for ui in locales for n in only or names}
    for row in manifest.get("placeholders", []):  # shots about to be shot again are seen anew
        row["shots"] = [s for s in row["shots"] if s not in redone]
    if "placeholders" in manifest:
        manifest["placeholders"] = [row for row in manifest["placeholders"] if row["shots"]]
    if "skipped" in manifest:  # shots about to be shot again are skipped anew or not at all
        manifest["skipped"] = [x for x in manifest["skipped"] if x not in redone]
        if not manifest["skipped"]:
            del manifest["skipped"]
    shutil.rmtree(dest / "failed", ignore_errors=True)
    server = Server()
    failed = []
    try:
        with sync_playwright() as p:
            env = {k: v for k, v in os.environ.items() if k != "LD_LIBRARY_PATH"}
            browser = p.chromium.launch(headless=not a.visible, env=env)
            for size, ui in [(z, u) for z in sizes for u in locales]:
                print(ui, flush=True)
                demo = json.loads(subprocess.run(["node", str(REPO / "authoring/tools/gallery_saves.mjs"), ui],
                                                 cwd=REPO, check=True, capture_output=True, text=True).stdout)
                r = Run(browser, server, ui, size, demo, data_strings(demo["players"]), only, manifest, dest)
                for shots, step in steps:
                    if only and not only.intersection(shots):
                        continue
                    try:
                        step(r)
                    except Exception as e:  # one broken step doesn't stop the gallery
                        failed.append(f"{r.name}/{step.__name__}: {str(e).splitlines()[0]}")
                        (dest / "failed").mkdir(exist_ok=True)
                        if r.page:
                            r.page.screenshot(path=str(dest / "failed" / f"{r.name}-{step.__name__}.png"))
                        print(f"  FAILED {failed[-1]}", flush=True)
                r.close()
                manifest["locales"][r.name] = dict(sorted(manifest["locales"][r.name].items(), key=lambda kv: names.index(kv[0])
                                                     if kv[0] in names else len(names)))
            browser.close()
    finally:
        server.stop()
        manifest_file.write_text(json.dumps(manifest, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(f"gallery: {dest}/ ({', '.join(locales)})" + (f"; /gallery?{'demo&' if DEMO else ''}set={a.set}" if a.set else ""))
    if failed:
        sys.exit("gallery: failed steps:\n  " + "\n  ".join(failed))


if __name__ == "__main__":
    main()
