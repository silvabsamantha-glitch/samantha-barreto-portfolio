#!/usr/bin/env python3
"""Mapeia para o Decap todo texto bilíngue que ainda não tem data-field.

Para cada elemento com data-pt (ou data-alt-pt, data-label-pt,
data-pt-placeholder) sem data-field, o script:
  1. grava o par PT/EN na lista `textos` do JSON da página (ou na lista
     `comum` de content/interface.json, quando o elemento faz parte do
     cabeçalho, do menu ou do rodapé, que se repetem em todas as páginas);
  2. marca o elemento com data-field="<namespace>.textos.<id>".

Cada item tem um id fixo (t001, t002...). O build_content.py encontra o
item pelo id, então reordenar ou editar no painel não troca textos de lugar.

Rode de novo sempre que uma página ganhar texto novo: só os elementos ainda
sem data-field são mapeados; os existentes ficam como estão.

Uso: python3 scripts/mapear_textos.py
"""
import json
import re
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"}
CHROME_CLASSES = ("v1-topo", "v1-menu", "v1-rail", "v1-rodape", "v1-pular", "skip-link")


def pages():
    out = [("index.html", "index", ROOT / "content/index.json", "textos"),
           ("sobre.html", "sobre", ROOT / "content/sobre.json", "textos"),
           ("cases/index.html", "casesIndex", ROOT / "content/cases-index.json", "textos"),
           ("notas/index.html", "notas", ROOT / "content/notas.json", "textos")]
    for p in sorted((ROOT / "cases").glob("case-*.html")):
        out.append((f"cases/{p.name}", "case", ROOT / f"content/cases/{p.stem}.json", "textos"))
    return out


def resumo(s, n=60):
    s = re.sub(r"<[^>]+>", "", s or "")
    s = re.sub(r"\s+", " ", s).strip()
    return s if len(s) <= n else s[: n - 1].rstrip() + "…"


class Scanner(HTMLParser):
    def __init__(self, src):
        super().__init__(convert_charrefs=True)
        self.src = src
        self.lines = [0]
        for line in src.splitlines(keepends=True):
            self.lines.append(self.lines[-1] + len(line))
        self.stack = []
        self.found = []
        self.secao = None
        self.existentes = []

    def off(self):
        l, c = self.getpos()
        return self.lines[l - 1] + c

    def handle_starttag(self, tag, attrs):
        self._start(tag, attrs, tag in VOID)

    def handle_startendtag(self, tag, attrs):
        self._start(tag, attrs, True)

    def _start(self, tag, attrs, void):
        d = dict(attrs)
        cls = d.get("class") or ""
        chrome = tag in ("header", "footer") or any(c in cls for c in CHROME_CLASSES) or any(e["chrome"] for e in self.stack)
        dentro_pt = any(e["pt"] for e in self.stack)
        tem_pt = "data-pt" in d
        if tag == "section" and d.get("data-rail-pt"):
            self.secao = resumo(d["data-rail-pt"], 50)
            self._por_rotulo = False
        elif ("slabel" in cls or "sec-label" in cls or "v1-olho" in cls) and d.get("data-pt"):
            self.secao = resumo(d["data-pt"], 50)
            self._por_rotulo = True
        elif tag == "h2" and d.get("data-pt") and not getattr(self, "_por_rotulo", False):
            self.secao = resumo(d["data-pt"], 50)
        if tag in ("section",) or ("sec" in cls.split()):
            self._por_rotulo = False
        e = {"tag": tag, "chrome": chrome, "pt": tem_pt}
        if "data-field" in d and re.search(r"\.(textos|comum)\.t\d+$", d["data-field"]):
            self.existentes.append((d["data-field"], self.secao, chrome))
        if not dentro_pt and "data-field" not in d and not d.get("data-nao-mapear"):
            tipo = None
            if tem_pt:
                tipo = "texto"
            elif "data-alt-pt" in d:
                tipo = "alt"
            elif "data-label-pt" in d:
                tipo = "label"
            elif "data-pt-placeholder" in d:
                tipo = "placeholder"
            if tipo:
                start = self.off()
                stt = self.get_starttag_text()
                self.found.append({"tag": tag, "tipo": tipo, "attrs": d, "start": start,
                                   "starttag": stt, "chrome": chrome, "secao": self.secao})
        if not void:
            self.stack.append(e)

    def handle_endtag(self, tag):
        for i in range(len(self.stack) - 1, -1, -1):
            if self.stack[i]["tag"] == tag:
                self.stack = self.stack[:i]
                return


PAPEL = {"h1": "Título principal", "h2": "Título", "h3": "Subtítulo", "h4": "Subtítulo",
         "a": "Link", "button": "Botão", "img": "Imagem", "li": "Item", "p": "Parágrafo"}


def item_de(f):
    d = f["attrs"]
    if f["tipo"] == "texto":
        pt, en = d.get("data-pt", ""), d.get("data-en", d.get("data-pt", ""))
    elif f["tipo"] == "alt":
        pt, en = d.get("data-alt-pt", ""), d.get("data-alt-en", d.get("data-alt-pt", ""))
    elif f["tipo"] == "label":
        pt, en = d.get("data-label-pt", ""), d.get("data-label-en", d.get("data-label-pt", ""))
    else:
        pt, en = d.get("data-pt-placeholder", ""), d.get("data-en-placeholder", d.get("data-pt-placeholder", ""))
    papel = {"alt": "Texto alternativo de imagem", "label": "Rótulo para leitor de tela",
             "placeholder": "Texto de exemplo do campo"}.get(f["tipo"]) or PAPEL.get(f["tag"], "Texto")
    onde = f["secao"] or ("Cabeçalho, menu e rodapé" if f["chrome"] else "Topo da página")
    return {"tipo": f["tipo"], "rotulo": f"{onde} · {papel}: {resumo(pt)}", "pt": pt, "en": en}


def gravar_json(path, original, data):
    """Mantém a formatação original do arquivo quando dá: se a chave nova não
    existia, ela é anexada ao fim em vez de reformatar o arquivo inteiro."""
    padrao = json.dumps(json.loads(original), ensure_ascii=False, indent=2) + "\n"
    antigo = json.loads(original)
    novas = [k for k in data if k not in antigo]
    if original != padrao and novas and original.rstrip().endswith("}") and all(data[k] == antigo.get(k) for k in antigo):
        corpo = original.rstrip()[:-1].rstrip()
        extra = "".join(",\n  " + json.dumps(k, ensure_ascii=False) + ": " +
                        json.dumps(data[k], ensure_ascii=False, indent=2).replace("\n", "\n  ") for k in novas)
        texto = corpo + extra + "\n}\n"
    else:
        texto = json.dumps(data, ensure_ascii=False, indent=2) + "\n"
    assert json.loads(texto) == data
    path.write_text(texto, encoding="utf-8")


def proximo_id(lista):
    n = 0
    for it in lista:
        m = re.match(r"t(\d+)$", it.get("id", ""))
        if m:
            n = max(n, int(m.group(1)))
    return n + 1


def main():
    iface_path = ROOT / "content/interface.json"
    iface_orig = iface_path.read_text(encoding="utf-8")
    iface = json.loads(iface_orig)
    comum = iface.setdefault("comum", [])
    comum_por_par = {(it["tipo"], it["pt"], it["en"]): it["id"] for it in comum}
    total = 0
    for rel, ns, jpath, chave in pages():
        hp = ROOT / rel
        src = hp.read_text(encoding="utf-8")
        sc = Scanner(src)
        sc.feed(src)
        sc.close()
        jorig = jpath.read_text(encoding="utf-8")
        data = json.loads(jorig)
        lista = data.setdefault(chave, [])
        # Atualiza o rótulo dos itens já mapeados (seção e começo do texto).
        por_id = {it["id"]: it for it in lista}
        for campo, secao, chrome in sc.existentes:
            iid = campo.rsplit(".", 1)[1]
            if campo.startswith(ns + "." + chave + ".") and iid in por_id:
                it = por_id[iid]
                papel = it["rotulo"].split(" · ", 1)[1].split(":", 1)[0] if " · " in it["rotulo"] else "Texto"
                it["rotulo"] = f"{secao or 'Topo da página'} · {papel}: {resumo(it['pt'])}"
        if not sc.found:
            if lista:
                gravar_json(jpath, jorig, data)
            continue
        edits = []
        for f in sc.found:
            item = item_de(f)
            if f["chrome"]:
                k = (item["tipo"], item["pt"], item["en"])
                if k not in comum_por_par:
                    iid = f"t{proximo_id(comum):03d}"
                    comum.append({"id": iid, **item, "rotulo": item["rotulo"].replace(item["rotulo"].split(" · ")[0], "Cabeçalho, menu e rodapé", 1)})
                    comum_por_par[k] = iid
                campo = f"interface.comum.{comum_por_par[k]}"
            else:
                iid = f"t{proximo_id(lista):03d}"
                lista.append({"id": iid, **item})
                campo = f"{ns}.{chave}.{iid}"
            stt = f["starttag"]
            novo = re.sub(r"^<([a-zA-Z0-9]+)", lambda m: f'<{m.group(1)} data-field="{campo}"', stt, count=1)
            edits.append((f["start"], f["start"] + len(stt), novo))
            total += 1
        out, cur = [], 0
        for a, b, t in sorted(edits):
            assert src[a:b] == [e for e in sc.found if e["start"] == a][0]["starttag"]
            out.append(src[cur:a]); out.append(t); cur = b
        out.append(src[cur:])
        hp.write_text("".join(out), encoding="utf-8")
        gravar_json(jpath, jorig, data)
        print(f"{rel}: {len(sc.found)} textos mapeados")
    gravar_json(iface_path, iface_orig, iface)
    print(f"Total: {total}. Textos comuns (cabeçalho, menu, rodapé): {len(comum)}")


if __name__ == "__main__":
    main()
