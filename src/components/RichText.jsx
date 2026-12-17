import { useState } from 'react';

// Lightweight markdown renderer for tutor answers: headings, bold, inline code,
// bullet/numbered lists, paragraphs and fenced code blocks with a copy button.

function CodeBlock({ lang, code }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };
  return (
    <div className="codeblock">
      <div className="codeblock-hd">
        <span>{lang || 'code'}</span>
        <button type="button" className="copybtn" onClick={copy}>{copied ? 'Copied' : 'Copy'}</button>
      </div>
      <pre><code>{code}</code></pre>
    </div>
  );
}

function inline(text, keyPrefix) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`|_[^_]+_)/g);
  return parts.map((part, i) => {
    const k = keyPrefix + '-' + i;
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) return <strong key={k}>{part.slice(2, -2)}</strong>;
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) return <code key={k} className="inline">{part.slice(1, -1)}</code>;
    if (part.startsWith('_') && part.endsWith('_') && part.length > 2) return <em key={k}>{part.slice(1, -1)}</em>;
    return part;
  });
}

function Markdown({ text }) {
  const lines = text.replace(/\r/g, '').split('\n');
  const blocks = [];
  let i = 0;
  let key = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) { i++; continue; }

    // Heading
    if (/^#{1,4}\s+/.test(trimmed)) {
      const level = trimmed.match(/^#+/)[0].length;
      const content = trimmed.replace(/^#+\s+/, '');
      blocks.push(level <= 3
        ? <h3 key={key++}>{inline(content, 'h' + key)}</h3>
        : <h4 key={key++}>{inline(content, 'h' + key)}</h4>);
      i++;
      continue;
    }

    // Horizontal rule
    if (/^(-{3,}|\*{3,})$/.test(trimmed)) {
      blocks.push(<hr key={key++} />);
      i++;
      continue;
    }

    // Unordered list
    if (/^[-*]\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
        const indent = lines[i].match(/^\s*/)[0].length;
        const content = lines[i].replace(/^\s*[-*]\s+/, '');
        // Continuation lines (indented, not a new list item) belong to this item.
        i++;
        const extra = [];
        while (i < lines.length && lines[i].trim() && !/^\s*[-*]\s+/.test(lines[i]) && !/^#{1,4}\s+/.test(lines[i].trim()) && /^\s{2,}/.test(lines[i])) {
          extra.push(lines[i].trim());
          i++;
        }
        const full = [content, ...extra].join(' ');
        items.push(
          <li key={key++} className={indent >= 2 ? 'nested' : ''}>
            {indent >= 2 ? <span className="faint">↳ </span> : null}
            {inline(full, 'li' + key)}
          </li>
        );
      }
      blocks.push(<ul key={key++}>{items}</ul>);
      continue;
    }

    // Ordered list
    if (/^\d+\.\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
        const content = lines[i].replace(/^\s*\d+\.\s+/, '');
        i++;
        const extra = [];
        while (i < lines.length && lines[i].trim() && !/^\s*\d+\.\s+/.test(lines[i]) && !/^\s*[-*]\s+/.test(lines[i]) && /^\s{2,}/.test(lines[i])) {
          extra.push(lines[i].trim());
          i++;
        }
        items.push(<li key={key++}>{inline([content, ...extra].join(' '), 'ol' + key)}</li>);
      }
      blocks.push(<ol key={key++}>{items}</ol>);
      continue;
    }

    // Paragraph (collect consecutive plain lines)
    const para = [];
    while (i < lines.length && lines[i].trim() && !/^\s*[-*]\s+/.test(lines[i]) && !/^\s*\d+\.\s+/.test(lines[i]) && !/^#{1,4}\s+/.test(lines[i].trim())) {
      para.push(lines[i].trim());
      i++;
    }
    blocks.push(<p key={key++}>{inline(para.join(' '), 'p' + key)}</p>);
  }

  return <div className="md">{blocks}</div>;
}

export default function RichText({ text }) {
  const src = String(text || '');
  const parts = [];
  const re = /```([a-zA-Z0-9+#.-]*)[ \t]*\n?([\s\S]*?)```/g;
  let last = 0;
  let m;
  let key = 0;
  while ((m = re.exec(src))) {
    if (m.index > last) parts.push(<Markdown key={key++} text={src.slice(last, m.index)} />);
    parts.push(<CodeBlock key={key++} lang={m[1]} code={m[2].replace(/\n$/, '')} />);
    last = re.lastIndex;
  }
  if (last < src.length) parts.push(<Markdown key={key++} text={src.slice(last)} />);
  return <>{parts}</>;
}
