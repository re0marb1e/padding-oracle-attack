import { createHash } from 'node:crypto';
import { readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { extname, isAbsolute, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../', import.meta.url));
const input = JSON.parse(readFileSync(0, 'utf8'));
const event = input.hook_event_name;

// 启动时注入的规则，以及补丁按扩展名注入的规则。同一次会话里，每条补丁规则只注入一次。
const rules = {
  start: ['edit-policy.md'],
  patch: [
    { extensions: ['.md'], file: 'doc-writing.md', label: '文档写作规范' },
    {
      extensions: ['.ts', '.tsx', '.mts', '.js', '.jsx', '.mjs', '.cjs'],
      file: 'coding-standards.md',
      label: '代码规范',
    },
  ],
};

function ruleBody(name) {
  return readFileSync(join(root, 'docs/rules', name), 'utf8')
    .replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '')
    .trim();
}

function reply(output) {
  process.stdout.write(JSON.stringify({ hookSpecificOutput: { hookEventName: event, ...output } }));
}

function matchedPatchRules(command) {
  const extensions = new Set();
  const headers = command.matchAll(/^\*\*\* (?:Add File|Update File|Delete File|Move to): (.+)$/gm);
  for (const [, path] of headers) {
    const target = relative(root, resolve(input.cwd, path.replace(/\r$/, '')));
    if (isAbsolute(target) || target.startsWith(`..${sep}`)) continue;
    extensions.add(extname(target));
  }
  return rules.patch.filter((rule) =>
    rule.extensions.some((extension) => extensions.has(extension)),
  );
}

function sessionMarker(file) {
  const key = JSON.stringify([root, input.session_id, input.agent_id, file]);
  return join(tmpdir(), `codex-rules-${createHash('sha256').update(key).digest('hex')}`);
}

function claim(file) {
  try {
    writeFileSync(sessionMarker(file), '', { flag: 'wx', mode: 0o600 });
    return true;
  } catch (error) {
    if (error.code !== 'EEXIST') throw error;
    return false;
  }
}

function clearPatchMarkers() {
  for (const rule of rules.patch) rmSync(sessionMarker(rule.file), { force: true });
}

if (event === 'SessionStart') {
  // Codex also emits SessionStart after compaction.
  clearPatchMarkers();
  reply({ additionalContext: rules.start.map(ruleBody).join('\n\n') });
} else if (event === 'PreToolUse') {
  const matched = matchedPatchRules(input.tool_input.command).filter((rule) => claim(rule.file));
  if (matched.length > 0) {
    reply({
      permissionDecision: 'deny',
      permissionDecisionReason: `已加载本仓的${matched.map((rule) => rule.label).join('和')}。请检查补丁是否符合规范，再重新提交补丁。`,
      additionalContext: matched.map((rule) => ruleBody(rule.file)).join('\n\n'),
    });
  }
} else if (event === 'SessionEnd') {
  clearPatchMarkers();
}
