// Vérifie qu'aucune espace ne disparaît à l'affichage dans le JSX.
//
// Deux causes possibles :
//
//  A. Bogue du compilateur de Next 16.2 (SWC). Un texte JSX qui contient une
//     entité HTML (&apos; &nbsp; &amp; ...) ET un saut de ligne perd l'espace
//     placée en tête, juste après une expression ou une balise.
//       {SITE.name} est née de l&apos;amitié de ses deux fondateurs,
//       Guillaume Haas et ...
//     s'affiche « Cap Rivageest née ». Il faut écrire {SITE.name}{" "}est née.
//
//  B. Règle normale du JSX. Un saut de ligne entre un texte et une expression
//     ou une balise de texte (a, strong, span, Link...) ne produit pas
//     d'espace. Il faut écrire {" "} en fin de ligne.
//
// Usage :
//   node scripts/verifier-jsx.mjs          liste les endroits fautifs
//   node scripts/verifier-jsx.mjs --fix    corrige les cas A
import fs from "node:fs";
import path from "node:path";
import ts from "typescript";

const root = process.cwd();
const fix = process.argv.includes("--fix");

const TEXT_TAGS = new Set([
  "a", "strong", "em", "b", "i", "span", "Link", "abbr", "code", "small",
  "sup", "sub", "u", "mark", "cite", "q", "time",
]);
const ENTITY = /&(?:#\d+|#x[0-9a-fA-F]+|[a-zA-Z][a-zA-Z0-9]*);/;

function listTsx(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name.startsWith(".")) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) listTsx(full, out);
    else if (full.endsWith(".tsx")) out.push(full);
  }
  return out;
}

const tagOf = (node) =>
  ts.isJsxElement(node)
    ? node.openingElement.tagName.getText()
    : ts.isJsxSelfClosingElement(node)
      ? node.tagName.getText()
      : null;

/** `{" "}` : une espace écrite exprès. */
const isSpaceExpression = (node) =>
  ts.isJsxExpression(node) &&
  node.expression !== undefined &&
  ts.isStringLiteralLike(node.expression) &&
  /^\s+$/.test(node.expression.text);

const isExpression = (node) =>
  ts.isJsxExpression(node) &&
  node.expression !== undefined &&
  !isSpaceExpression(node);

const isElement = (node) => tagOf(node) !== null;
const isTextTag = (node) => TEXT_TAGS.has(tagOf(node) ?? "");
const excerpt = (text, length = 30) =>
  text.replace(/\s+/g, " ").trim().slice(0, length);

let total = 0;

for (const file of ["app", "components"].flatMap((dir) =>
  listTsx(path.join(root, dir)),
)) {
  const source = fs.readFileSync(file, "utf8");
  const sourceFile = ts.createSourceFile(
    file,
    source,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  );
  const relative = path.relative(root, file);
  const edits = [];

  const report = (position, kind, message) => {
    const { line } = sourceFile.getLineAndCharacterOfPosition(position);
    console.log(`${relative}:${line + 1}  [${kind}] ${message}`);
    total += 1;
  };

  /** Texte brut du premier ou du dernier enfant d'une balise, s'il s'agit de texte. */
  const edgeText = (node, last) => {
    if (!ts.isJsxElement(node) || node.children.length === 0) return null;
    const child = node.children[last ? node.children.length - 1 : 0];
    return ts.isJsxText(child) ? source.slice(child.pos, child.end) : null;
  };
  // Une balise dont le texte commence ou finit par une espace sur la même
  // ligne porte elle-même l'espace : <span> de la formule</span>.
  const opensWithSpace = (node) => {
    const raw = edgeText(node, false);
    return (
      raw !== null &&
      /^[ \t]+\S/.test(raw) &&
      !(raw.includes("\n") && ENTITY.test(raw))
    );
  };
  const closesWithSpace = (node) => {
    const raw = edgeText(node, true);
    return raw !== null && /\S[ \t]+$/.test(raw);
  };

  const visit = (node) => {
    if (ts.isJsxElement(node) || ts.isJsxFragment(node)) {
      const children = node.children;
      for (let index = 0; index < children.length; index += 1) {
        const child = children[index];
        if (!ts.isJsxText(child) || child.containsOnlyTriviaWhiteSpaces) continue;

        const raw = source.slice(child.pos, child.end);
        const previous = children[index - 1];
        const next = children[index + 1];

        // A. espace de tête avalée par le compilateur
        const lead = /^[ \t]+(?=\S)/.exec(raw);
        if (
          previous &&
          (isExpression(previous) || isElement(previous)) &&
          lead &&
          raw.includes("\n") &&
          ENTITY.test(raw)
        ) {
          report(
            child.pos,
            "A",
            `« ${excerpt(previous.getText(sourceFile).slice(-26))} » + « ${excerpt(raw)}… »`,
          );
          edits.push({
            start: child.pos,
            end: child.pos + lead[0].length,
            text: '{" "}',
          });
        }

        // B. saut de ligne entre un texte et son voisin
        if (
          next &&
          (isExpression(next) || isTextTag(next)) &&
          /\S[ \t]*\r?\n\s*$/.test(raw)
        ) {
          const tail = raw.trimEnd();
          if (
            !/[(«“'’]$/.test(tail) &&
            !/&nbsp;$/.test(tail) &&
            !opensWithSpace(next)
          ) {
            report(
              next.getStart(sourceFile),
              "B",
              `« …${excerpt(tail.slice(-26))} » puis « ${excerpt(next.getText(sourceFile), 34)} »`,
            );
          }
        }
        if (
          previous &&
          (isExpression(previous) || isTextTag(previous)) &&
          /^[ \t]*\r?\n\s*\S/.test(raw)
        ) {
          const head = raw.trimStart();
          if (
            !/^[.,;:)»”…]/.test(head) &&
            !/^&nbsp;/.test(head) &&
            !closesWithSpace(previous)
          ) {
            report(
              child.pos,
              "B",
              `« ${excerpt(previous.getText(sourceFile).slice(-30))} » puis « ${excerpt(head)}… »`,
            );
          }
        }
      }
    }
    ts.forEachChild(node, visit);
  };
  visit(sourceFile);

  if (fix && edits.length > 0) {
    let output = source;
    for (const edit of edits.sort((a, b) => b.start - a.start)) {
      output = output.slice(0, edit.start) + edit.text + output.slice(edit.end);
    }
    fs.writeFileSync(file, output);
  }
}

if (total === 0) {
  console.log("JSX : aucune espace perdue.");
} else {
  console.log(
    `JSX : ${total} espace(s) perdue(s). Écrire {" "} à l'endroit indiqué${fix ? " (cas A corrigés)" : ""}.`,
  );
  if (!fix) process.exit(1);
}
