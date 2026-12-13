#!/usr/bin/env python3
"""data/scholar.bib  ->  data/publications.js

Google Scholar'dan dışa aktarılan BibTeX dosyasını okur, yinelenen kayıtları
ayıklar, her kaydı bir başlığa (dergi makalesi, bildiri, ön baskı ...) yerleştirir
ve sitenin okuduğu data/publications.js dosyasını üretir.

Elle düzeltmeler data/pub-overrides.json dosyasından okunur.
Yalnızca standart kütüphane kullanır:  python3 tools/build_publications.py
"""
import json
import pathlib
import re
import unicodedata

ROOT = pathlib.Path(__file__).resolve().parent.parent
BIB = ROOT / "data" / "scholar.bib"
OVERRIDES = ROOT / "data" / "pub-overrides.json"
OUT = ROOT / "data" / "publications.js"
ME = "karaarslan"

# ---------- LaTeX -> Unicode ----------
ACCENTS = {
    '"': {"a": "ä", "o": "ö", "u": "ü", "A": "Ä", "O": "Ö", "U": "Ü", "e": "ë", "i": "ï"},
    "c": {"c": "ç", "s": "ş", "C": "Ç", "S": "Ş"},
    "u": {"g": "ğ", "G": "Ğ", "a": "ă"},
    "v": {"z": "ž", "c": "č", "s": "š", "Z": "Ž", "C": "Č", "S": "Š", "r": "ř", "e": "ě"},
    "^": {"a": "â", "i": "î", "u": "û", "A": "Â", "I": "Î", "e": "ê", "o": "ô"},
    "'": {"a": "á", "e": "é", "i": "í", "o": "ó", "u": "ú", "c": "ć", "n": "ń"},
    "`": {"a": "à", "e": "è", "i": "ì", "o": "ò", "u": "ù"},
    "~": {"n": "ñ", "a": "ã", "o": "õ"},
    ".": {"I": "İ", "z": "ż"},
}


def delatex(s):
    s = s.replace("{\\i}", "ı").replace("\\i ", "ı")
    # {\"u}  {\c{s}}  {\u{g}}  {\.I}  \"{u}
    def acc(m):
        return ACCENTS.get(m.group(1), {}).get(m.group(2), m.group(2))
    s = re.sub(r"\{\\([\"cuv^'`~.])\{?\\?([A-Za-zı])\}?\}", acc, s)
    s = re.sub(r"\\([\"cuv^'`~.])\{\\?([A-Za-zı])\}", acc, s)
    s = re.sub(r"\\([\"^'`~.])([A-Za-z])", acc, s)
    s = s.replace("\\&", "&").replace("\\_", "_").replace("\\%", "%").replace("\\#", "#")
    s = s.replace("~", " ").replace("--", "–")
    s = re.sub(r"[{}]", "", s)
    s = unicodedata.normalize("NFC", s)       # "i" + birleşen nokta gibi artıkları toparla
    s = s.replace("\u0327", "")               # yalnız kalmış birleşen çengel
    return re.sub(r"\s+", " ", s).strip()


# ---------- BibTeX okuma ----------
def parse_bib(text):
    entries = []
    for m in re.finditer(r"@(\w+)\{([^,]*),(.*?)\n\}", text, flags=re.S):
        fields = {}
        for f in re.finditer(r"^\s*(\w+)\s*=\s*(.*?),?\s*$", m.group(3), flags=re.M):
            val = f.group(2).strip()
            if val.startswith("{") and val.endswith("}"):
                val = val[1:-1]
            fields[f.group(1).lower()] = delatex(val)
        entries.append({"type": m.group(1).lower(), "key": m.group(2), **fields})
    return entries


def norm(s):
    """Karşılaştırma için: küçük harf, aksansız, yalnızca harf ve rakam."""
    s = s.replace("ı", "i").replace("İ", "i")
    s = unicodedata.normalize("NFKD", s.lower())
    return re.sub(r"[^a-z0-9]", "", s)


def tr_title(word):
    """KÖROĞLU -> Köroğlu (Türkçe i/ı kurallarıyla)."""
    if len(word) < 3 or word != word.upper() or not any(ch.isalpha() for ch in word):
        return word
    rest = word[1:].replace("I", "ı").replace("İ", "i").lower()
    return word[0] + rest


def authors(raw):
    """'Karaarslan, Enis and Ak{\\i}n, G.' -> 'Karaarslan E., Akın G.'"""
    out = []
    for a in re.split(r"\s+and\s+", raw or ""):
        a = a.strip()
        if not a:
            continue
        if a.lower() == "others":
            out.append("et al.")
            continue
        last, _, first = a.partition(",")
        if not first:                       # "Enis Karaarslan" biçimi
            parts = a.split()
            last, first = parts[-1], " ".join(parts[:-1])
        last = " ".join(tr_title(w) for w in last.split())
        initials = " ".join(w[0].upper() + "." for w in re.split(r"[\s.\-]+", first.strip()) if w)
        out.append((last + " " + initials).strip())
    return ", ".join(out)


def find_url(e):
    for k in ("url", "journal", "organization", "publisher", "note"):
        v = e.get(k, "")
        m = re.search(r"https?://\S+", v)
        if m:
            return m.group(0).rstrip(".,")
        m = re.search(r"(?:dx\.)?doi\.org/(10\.\S+)", v) or re.match(r"(10\.\d{4,9}/\S+)$", v)
        if m:
            return "https://doi.org/" + m.group(1)
    return ""


def is_link(v):
    return bool(re.search(r"https?://|doi\.org/|^10\.\d{4,9}/", v or ""))


def venue(e):
    v = e.get("journal") or e.get("booktitle") or ""
    if is_link(v):
        low = v.lower()
        v = ("arXiv" if "arxiv" in low else "ResearchGate" if "researchgate" in low
             else "Zenodo" if "zenodo" in low else "")
    if v == "arXiv e-prints":
        v = "arXiv"
    if not v:
        for k in ("school", "note", "publisher", "organization"):
            if e.get(k) and not is_link(e[k]):
                v = e[k]
                break
    elif e["type"] in ("incollection", "book") and e.get("publisher") and not is_link(e["publisher"]):
        v += " · " + e["publisher"]
    vol, num, pages = e.get("volume", ""), e.get("number", ""), e.get("pages", "")
    if vol or num:
        v += ", " + vol + (f"({num})" if num else "")
    if pages and not pages.lower().startswith("arxiv"):
        v += ", " + pages
    return v.strip(" ,·")


# ---------- sınıflandırma ----------
def classify(e):
    t = e["type"]
    blob = " ".join(e.get(k, "") for k in ("journal", "booktitle", "publisher", "organization", "note", "url")).lower()
    mine = ME in norm(e.get("author", ""))
    if "patent" in blob:
        return "patent"
    if t == "phdthesis":
        return "thesis" if mine else "supervised"
    if "arxiv" in blob:
        return "preprint"
    if "researchgate" in blob or "zenodo" in blob:
        return "talk"
    if t == "inproceedings":
        return "conference"
    if t == "incollection":
        return "chapter" if mine else "translation"
    if t == "book":
        return "book"
    if t == "article":
        if not e.get("journal"):
            return "preprint"
        return "journal"
    # misc: Scholar'ın türünü bilemediği kayıtlar
    if e.get("journal"):
        return "journal"
    if e.get("publisher"):
        return "book"
    return "talk"


def richness(e):
    return sum(1 for k in ("journal", "booktitle", "volume", "number", "pages", "year", "publisher") if e.get(k))


def main():
    ov = json.loads(OVERRIDES.read_text(encoding="utf-8")) if OVERRIDES.exists() else {}
    drop = [norm(x) for x in ov.get("drop", [])]
    force = {norm(k): v for k, v in ov.get("category", {}).items()}

    best = {}
    for e in parse_bib(BIB.read_text(encoding="utf-8")):
        if not e.get("title"):
            continue
        n = norm(e["title"])
        if any(d and d in n for d in drop):
            continue
        if n not in best or richness(e) > richness(best[n]):
            best[n] = e

    pubs = []
    for n, e in best.items():
        cat = classify(e)
        for k, v in force.items():
            if k and k in n:
                cat = v
        year = int(e["year"]) if e.get("year", "").isdigit() else 0
        pubs.append({"title": e["title"], "authors": authors(e.get("author", "")), "venue": venue(e),
                     "year": year, "cat": cat, "url": find_url(e)})
    pubs.sort(key=lambda p: (-p["year"], norm(p["title"])))

    OUT.write_text(
        "/* Bu dosya tools/build_publications.py tarafından data/scholar.bib dosyasından üretilir.\n"
        "   Elle düzenleme: kalıcı düzeltmeleri data/pub-overrides.json dosyasına yaz. */\n"
        "window.PUBS = " + json.dumps(pubs, ensure_ascii=False, indent=1) + ";\n", encoding="utf-8")

    counts = {}
    for p in pubs:
        counts[p["cat"]] = counts.get(p["cat"], 0) + 1
    print(f"{len(pubs)} kayıt yazıldı:", ", ".join(f"{k}={v}" for k, v in sorted(counts.items())))


if __name__ == "__main__":
    main()
