import argparse
import shutil
import subprocess
import sys
import tempfile
import xml.etree.ElementTree as ET
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit


ROOT = Path(__file__).resolve().parents[1]
SCRIPT_FILES = ("main.js", "content.js", "content.en.js")


class DocumentAudit(HTMLParser):
    def __init__(self, path):
        super().__init__(convert_charrefs=True)
        self.path = path
        self.errors = []
        self.ids = set()
        self.links = []
        self.controls = []
        self.label_targets = set()
        self.nested_label_targets = set()
        self.aria_references = []
        self.label_stack = []
        self.named_elements = []
        self.h1_count = 0

    def handle_starttag(self, tag, raw_attrs):
        self._handle_start(tag, self._normalized_attrs(raw_attrs))

    def handle_startendtag(self, tag, raw_attrs):
        self._handle_start(tag, self._normalized_attrs(raw_attrs))
        self.handle_endtag(tag)

    @staticmethod
    def _normalized_attrs(raw_attrs):
        return {key: value or "" for key, value in raw_attrs}

    def _handle_start(self, tag, attrs):
        element_id = attrs.get("id")
        if element_id:
            if element_id in self.ids:
                self.errors.append(f"duplicate id '{element_id}'")
            self.ids.add(element_id)

        if tag == "h1":
            self.h1_count += 1
        if tag == "img":
            if "alt" not in attrs:
                self.errors.append("image is missing an alt attribute")
            for item in self.named_elements:
                item["text"].append(attrs.get("alt", ""))

        if tag in {"a", "link"} and attrs.get("href"):
            self.links.append(attrs["href"])
        if attrs.get("src"):
            self.links.append(attrs["src"])

        if tag == "label":
            label_target = attrs.get("for")
            if label_target:
                self.label_targets.add(label_target)
            self.label_stack.append({"target": label_target})

        if tag in {"input", "select", "textarea"} and attrs.get("type") != "hidden":
            self.controls.append(attrs)
            if element_id and self.label_stack:
                self.nested_label_targets.add(element_id)

        for attribute in ("aria-labelledby", "aria-describedby"):
            if attrs.get(attribute):
                self.aria_references.extend(attrs[attribute].split())

        if tag in {"a", "button"}:
            self.named_elements.append(
                {
                    "tag": tag,
                    "text": [],
                    "aria_label": attrs.get("aria-label", ""),
                    "title": attrs.get("title", ""),
                }
            )

    def handle_endtag(self, tag):
        if tag == "label" and self.label_stack:
            self.label_stack.pop()
        if tag in {"a", "button"}:
            for index in range(len(self.named_elements) - 1, -1, -1):
                item = self.named_elements[index]
                if item["tag"] == tag:
                    self.named_elements.pop(index)
                    if not (
                        "".join(item["text"]).strip()
                        or item["aria_label"].strip()
                        or item["title"].strip()
                    ):
                        self.errors.append(f"<{tag}> is missing an accessible name")
                    break

    def handle_data(self, data):
        for item in self.named_elements:
            item["text"].append(data)


class InlineScriptCollector(HTMLParser):
    def __init__(self):
        super().__init__()
        self.scripts = []
        self.current_script = None

    def handle_starttag(self, tag, raw_attrs):
        attrs = DocumentAudit._normalized_attrs(raw_attrs)
        script_type = attrs.get("type", "").lower()
        is_javascript = script_type in {
            "",
            "text/javascript",
            "application/javascript",
            "module",
        }
        if tag == "script" and not attrs.get("src") and is_javascript:
            self.current_script = []

    def handle_endtag(self, tag):
        if tag == "script" and self.current_script is not None:
            script = "".join(self.current_script)
            if script.strip():
                self.scripts.append(script)
            self.current_script = None

    def handle_data(self, data):
        if self.current_script is not None:
            self.current_script.append(data)


def audit_local_links(path, hrefs, documents, errors):
    for href in hrefs:
        try:
            parsed = urlsplit(href)
        except ValueError:
            errors.append(f"{path.relative_to(ROOT)} has an invalid URL: {href}")
            continue
        if parsed.scheme or parsed.netloc or not parsed.path and not parsed.fragment:
            continue

        target = path if not parsed.path else path.parent / unquote(parsed.path)
        target = target.resolve()
        try:
            target.relative_to(ROOT)
        except ValueError:
            errors.append(f"{path.relative_to(ROOT)} links outside the repository: {href}")
            continue

        if target.is_dir() or parsed.path.endswith("/"):
            target = target / "index.html"
        if not target.is_file():
            errors.append(f"{path.relative_to(ROOT)} links to a missing file: {href}")
            continue

        fragment = unquote(parsed.fragment)
        if fragment and target in documents and fragment not in documents[target].ids:
            errors.append(f"{path.relative_to(ROOT)} links to a missing fragment: {href}")


def audit_documents():
    paths = sorted(
        path.resolve()
        for path in ROOT.rglob("*.html")
        if ".git" not in path.parts and "node_modules" not in path.parts
    )
    errors = []
    documents = {}

    if not paths:
        return {}, ["no HTML files found"]

    for path in paths:
        try:
            source = path.read_text(encoding="utf-8")
        except UnicodeDecodeError:
            errors.append(f"{path.relative_to(ROOT)} is not valid UTF-8")
            continue

        audit = DocumentAudit(path)
        audit.feed(source)
        documents[path] = audit
        for error in audit.errors:
            errors.append(f"{path.relative_to(ROOT)}: {error}")
        if audit.h1_count != 1:
            errors.append(
                f"{path.relative_to(ROOT)} must contain exactly one h1; found {audit.h1_count}"
            )
        for target in audit.label_targets:
            if target not in audit.ids:
                errors.append(
                    f"{path.relative_to(ROOT)} has a label for missing id '{target}'"
                )
        for target in audit.aria_references:
            if target not in audit.ids:
                errors.append(
                    f"{path.relative_to(ROOT)} references missing accessibility id '{target}'"
                )
        for control in audit.controls:
            control_id = control.get("id")
            has_label = control_id and (
                control_id in audit.label_targets
                or control_id in audit.nested_label_targets
            )
            has_aria_name = control.get("aria-label") or control.get("aria-labelledby")
            if not has_label and not has_aria_name:
                errors.append(
                    f"{path.relative_to(ROOT)} has an unlabeled <{control.get('type', 'control')}>"
                )

    for path, audit in documents.items():
        audit_local_links(path, audit.links, documents, errors)
    return documents, errors


def audit_sitemap():
    errors = []
    sitemap_path = ROOT / "sitemap.xml"
    try:
        root = ET.parse(sitemap_path).getroot()
    except (ET.ParseError, OSError) as error:
        return [f"sitemap.xml could not be parsed: {error}"]

    sitemap_ns = "{http://www.sitemaps.org/schemas/sitemap/0.9}"
    xhtml_ns = "{http://www.w3.org/1999/xhtml}"
    entries = root.findall(f"{sitemap_ns}url")
    if not entries:
        errors.append("sitemap.xml contains no URL entries")

    for entry in entries:
        location = entry.findtext(f"{sitemap_ns}loc", default="")
        if not location.startswith("https://rick-har.github.io/portfolio/"):
            errors.append(f"sitemap.xml contains an unexpected URL: {location}")
        languages = {
            link.get("hreflang")
            for link in entry.findall(f"{xhtml_ns}link")
        }
        if not {"ja", "en", "x-default"}.issubset(languages):
            errors.append(f"sitemap entry is missing language alternates: {location}")

    robots_path = ROOT / "robots.txt"
    try:
        robots = robots_path.read_text(encoding="ascii")
    except (UnicodeDecodeError, OSError) as error:
        errors.append(f"robots.txt could not be read: {error}")
    else:
        expected = "Sitemap: https://rick-har.github.io/portfolio/sitemap.xml"
        if expected not in robots.splitlines():
            errors.append("robots.txt is missing the portfolio sitemap URL")
    return errors


def audit_javascript(documents):
    node = shutil.which("node")
    if not node:
        return ["Node.js is required for JavaScript syntax checks"]

    errors = []
    with tempfile.TemporaryDirectory() as temporary_directory:
        paths = [ROOT / name for name in SCRIPT_FILES]
        for html_path in documents:
            collector = InlineScriptCollector()
            collector.feed(html_path.read_text(encoding="utf-8"))
            for index, script in enumerate(collector.scripts):
                script_path = Path(temporary_directory) / (
                    f"{html_path.stem}-{index}.js"
                )
                script_path.write_text(script, encoding="utf-8")
                paths.append(script_path)

        for path in paths:
            if not path.is_file():
                errors.append(f"JavaScript file is missing: {path}")
                continue
            result = subprocess.run(
                [node, "--check", str(path)],
                capture_output=True,
                text=True,
                check=False,
            )
            if result.returncode:
                message = result.stderr.strip() or result.stdout.strip()
                errors.append(f"JavaScript syntax error in {path.name}: {message}")
    return errors


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument(
        "--skip-js",
        action="store_true",
        help="skip Node.js syntax checks when Node.js is unavailable",
    )
    args = parser.parse_args()

    documents, errors = audit_documents()
    errors.extend(audit_sitemap())
    if not args.skip_js:
        errors.extend(audit_javascript(documents))

    if errors:
        for error in errors:
            print(f"ERROR: {error}", file=sys.stderr)
        return 1

    checks = "HTML, local links, accessibility basics, and sitemap"
    if not args.skip_js:
        checks += ", JavaScript syntax"
    print(f"Portfolio checks passed: {len(documents)} HTML pages; {checks}.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
