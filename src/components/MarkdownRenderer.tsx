import Link from 'next/link';
import React from 'react';

/**
 * Lightweight, safe Markdown renderer (zero dangerouslySetInnerHTML / XSS risk)
 * for Supabase blog content: headings, bold, italic, links, and lists.
 */
function renderInline(text: string): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  const regex = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith('**') && token.endsWith('**')) {
      parts.push(
        <strong key={key++} className="font-bold text-white">
          {token.slice(2, -2)}
        </strong>
      );
    } else if (token.startsWith('*') && token.endsWith('*')) {
      parts.push(
        <em key={key++} className="italic text-zinc-200">
          {token.slice(1, -1)}
        </em>
      );
    } else if (token.startsWith('`') && token.endsWith('`')) {
      parts.push(
        <code
          key={key++}
          className="px-1.5 py-0.5 rounded bg-white/10 text-cyan-300 text-sm font-mono"
        >
          {token.slice(1, -1)}
        </code>
      );
    } else if (token.startsWith('[')) {
      const linkMatch = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (linkMatch) {
        const [, label, href] = linkMatch;
        const safeHref =
          href.startsWith('/') || href.startsWith('https://') || href.startsWith('http://')
            ? href
            : '#';
        if (safeHref.startsWith('/')) {
          parts.push(
            <Link
              key={key++}
              href={safeHref}
              className="text-cyan-400 underline underline-offset-4 hover:text-white transition-colors"
            >
              {label}
            </Link>
          );
        } else {
          parts.push(
            <a
              key={key++}
              href={safeHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-400 underline underline-offset-4 hover:text-white transition-colors"
            >
              {label}
            </a>
          );
        }
      }
    }
    lastIndex = match.index + token.length;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }
  return parts;
}

export function MarkdownRenderer({ content }: { content: string }) {
  const lines = content.replace(/\r\n/g, '\n').split('\n');
  const blocks: React.ReactNode[] = [];
  let listItems: string[] = [];
  let ordered = false;
  let key = 0;

  const flushList = () => {
    if (listItems.length === 0) return;
    if (ordered) {
      blocks.push(
        <ol
          key={key++}
          className="list-decimal list-inside space-y-2.5 text-zinc-300 leading-relaxed pl-1"
        >
          {listItems.map((item, idx) => (
            <li key={idx}>{renderInline(item)}</li>
          ))}
        </ol>
      );
    } else {
      blocks.push(
        <ul
          key={key++}
          className="list-disc list-inside space-y-2.5 text-zinc-300 leading-relaxed pl-1"
        >
          {listItems.map((item, idx) => (
            <li key={idx}>{renderInline(item)}</li>
          ))}
        </ul>
      );
    }
    listItems = [];
  };

  for (const raw of lines) {
    const line = raw.trim();
    if (!line) {
      flushList();
      continue;
    }

    if (line.startsWith('### ')) {
      flushList();
      blocks.push(
        <h3 key={key++} className="font-display text-xl sm:text-2xl font-bold text-white pt-4">
          {renderInline(line.slice(4))}
        </h3>
      );
    } else if (line.startsWith('## ')) {
      flushList();
      blocks.push(
        <h2 key={key++} className="font-display text-2xl sm:text-3xl font-black text-white pt-6">
          {renderInline(line.slice(3))}
        </h2>
      );
    } else if (/^[-*]\s+/.test(line)) {
      if (listItems.length > 0 && ordered) flushList();
      ordered = false;
      listItems.push(line.replace(/^[-*]\s+/, ''));
    } else if (/^\d+\.\s+/.test(line)) {
      if (listItems.length > 0 && !ordered) flushList();
      ordered = true;
      listItems.push(line.replace(/^\d+\.\s+/, ''));
    } else {
      flushList();
      blocks.push(
        <p key={key++} className="text-zinc-300 leading-relaxed text-base sm:text-lg">
          {renderInline(line)}
        </p>
      );
    }
  }
  flushList();

  return <div className="space-y-5">{blocks}</div>;
}
