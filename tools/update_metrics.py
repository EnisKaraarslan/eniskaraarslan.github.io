#!/usr/bin/env python3
"""data/metrics.js dosyasındaki atıf göstergelerini günceller.

Kaynaklar ve gereken ortam değişkenleri (GitHub'da "secret" olarak tanımlanır):
  OpenAlex        OPENALEX_API_KEY                        (ücretsiz)
  Scopus          SCOPUS_API_KEY  [+ SCOPUS_INSTTOKEN]    (Elsevier, kurum erişimi gerekir)
  Google Scholar  anahtar yok; profil sayfası okunmaya çalışılır, Google engellerse eski değer kalır
  Web of Science  otomatik değil; data/metrics.js içine elle yazılır

Bir kaynak alınamazsa o kaynağın eski değeri korunur; betik hata vermez.
Yalnızca standart kütüphane kullanır:  python3 tools/update_metrics.py
"""
import datetime
import json
import os
import pathlib
import re
import urllib.error
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
FILE = ROOT / "data" / "metrics.js"

OPENALEX_AUTHOR = "A5051304181"
ORCID = "0000-0002-3595-8783"
SCHOLAR_USER = "D3dqZ5UAAAAJ"
UA = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36"


def get(url, headers=None):
    req = urllib.request.Request(url, headers={"User-Agent": UA, **(headers or {})})
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read().decode("utf-8", "replace")


def openalex():
    key = os.environ.get("OPENALEX_API_KEY")
    if not key:
        raise RuntimeError("OPENALEX_API_KEY tanımlı değil")
    d = json.loads(get(f"https://api.openalex.org/authors/{OPENALEX_AUTHOR}?api_key={key}"))
    s = d.get("summary_stats") or {}
    return {"citations": d.get("cited_by_count"), "h": s.get("h_index"), "i10": s.get("i10_index")}


def scopus():
    key = os.environ.get("SCOPUS_API_KEY")
    if not key:
        raise RuntimeError("SCOPUS_API_KEY tanımlı değil")
    headers = {"X-ELS-APIKey": key, "Accept": "application/json"}
    if os.environ.get("SCOPUS_INSTTOKEN"):
        headers["X-ELS-Insttoken"] = os.environ["SCOPUS_INSTTOKEN"]
    d = json.loads(get(f"https://api.elsevier.com/content/author/orcid/{ORCID}?view=METRICS", headers))
    r = d["author-retrieval-response"]
    r = r[0] if isinstance(r, list) else r
    core = r.get("coredata", {})
    return {"citations": int(core["citation-count"]), "h": int(r["h-index"]), "i10": None}


def scholar():
    html = get(f"https://scholar.google.com/citations?user={SCHOLAR_USER}&hl=en")
    cells = [int(x) for x in re.findall(r'<td class="gsc_rsb_std">(\d+)</td>', html)]
    if len(cells) < 5:      # engellendi ya da sayfa yapısı değişti
        raise RuntimeError("profil tablosu okunamadı (Google isteği engellemiş olabilir)")
    return {"citations": cells[0], "h": cells[2], "i10": cells[4]}


FETCHERS = {"openalex": openalex, "scopus": scopus, "scholar": scholar}


def main():
    text = FILE.read_text(encoding="utf-8")
    head = text[:text.index("window.METRICS")]
    data = json.loads(text[text.index("{", len(head)):text.rindex("}") + 1])
    today = datetime.date.today().isoformat()
    for src in data["sources"]:
        fn = FETCHERS.get(src["key"])
        if not fn or not src.get("auto", True):
            continue
        try:
            new = fn()
        except (RuntimeError, urllib.error.URLError, KeyError, ValueError, TimeoutError, OSError) as err:
            print(f"- {src['label']}: atlandı ({err})")
            continue
        if new.get("citations") is None:
            print(f"- {src['label']}: atlandı (değer gelmedi)")
            continue
        src.update(new)
        src["date"] = today
        print(f"+ {src['label']}: atıf={new['citations']} h={new['h']} i10={new['i10']}")
    FILE.write_text(head + "window.METRICS = " + json.dumps(data, ensure_ascii=False, indent=1) + ";\n",
                    encoding="utf-8")


if __name__ == "__main__":
    main()
