// Usage: node scripts/keep-short-words.mjs
// Puts a no-break space (U+00A0) after one-letter Polish words in visible
// texts, so they never end a line. Safe to run again. Run Prettier afterwards.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import ts from 'typescript';

const shortWord = /(?<=^|[\s„(])([aiouwz])[ \t\r\n]+(?=\S|$)/gi;

// Prompts and log messages in English.
const skippedFiles = [join('src', 'lib', 'assistant', 'model.ts')];
const skippedNames = new Set(['alt', 'aria-label', 'className']);

function isSkipped(node) {
  if (ts.isImportDeclaration(node)) return true;
  if (ts.isPropertyAssignment(node) || ts.isJsxAttribute(node)) {
    return skippedNames.has(node.name.getText());
  }
  // Page titles and descriptions are never wrapped by the site.
  return (
    ts.isCallExpression(node) && node.expression.getText() === 'pageMetadata'
  );
}

function isText(node) {
  return (
    ts.isJsxText(node) ||
    ts.isStringLiteral(node) ||
    ts.isNoSubstitutionTemplateLiteral(node) ||
    ts.isTemplateHead(node) ||
    ts.isTemplateMiddle(node) ||
    ts.isTemplateTail(node)
  );
}

const entries = await readdir('src', { recursive: true });
for (const entry of entries) {
  const file = join('src', entry);
  if (!/\.tsx?$/.test(file) || skippedFiles.includes(file)) continue;
  const source = await readFile(file, 'utf8');
  const tree = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true);
  const edits = [];
  const visit = (node) => {
    if (isSkipped(node)) return;
    if (isText(node)) {
      // Keep the opening quote out, so a word right after it is found too.
      const start = node.getStart() + (ts.isJsxText(node) ? 0 : 1);
      const text = source.slice(start, node.end);
      const fixed = text.replace(shortWord, '$1\u00a0');
      if (fixed !== text) edits.push({ start, end: node.end, fixed });
    }
    ts.forEachChild(node, visit);
  };
  visit(tree);
  if (edits.length === 0) continue;
  let result = source;
  for (const { start, end, fixed } of edits.reverse()) {
    result = result.slice(0, start) + fixed + result.slice(end);
  }
  await writeFile(file, result);
  console.log(`${file}: ${edits.length}`);
}
