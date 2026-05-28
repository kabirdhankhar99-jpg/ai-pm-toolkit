"use client";

import React from "react";

function renderMarkdown(text: string): React.ReactNode[] {
  const lines = text.split("\n");
  const nodes: React.ReactNode[] = [];
  let i = 0;

  const inlineFormat = (line: string, key: string | number): React.ReactNode => {
    const parts: React.ReactNode[] = [];
    const regex = /(\*\*.*?\*\*|\*.*?\*|`.*?`|\[.*?\]\(.*?\))/g;
    let last = 0;
    let m: RegExpExecArray | null;
    let idx = 0;
    while ((m = regex.exec(line)) !== null) {
      if (m.index > last) parts.push(line.slice(last, m.index));
      const token = m[0];
      if (token.startsWith("**")) {
        parts.push(<strong key={`${key}-b${idx}`}>{token.slice(2, -2)}</strong>);
      } else if (token.startsWith("*")) {
        parts.push(<em key={`${key}-i${idx}`}>{token.slice(1, -1)}</em>);
      } else if (token.startsWith("`")) {
        parts.push(
          <code key={`${key}-c${idx}`} className="bg-gray-100 rounded px-1 py-0.5 text-sm font-mono text-gray-800">
            {token.slice(1, -1)}
          </code>
        );
      } else {
        const linkText = token.match(/\[(.*?)\]/)?.[1] ?? "";
        const href = token.match(/\((.*?)\)/)?.[1] ?? "#";
        parts.push(
          <a key={`${key}-a${idx}`} href={href} className="text-blue-600 underline" target="_blank" rel="noreferrer">
            {linkText}
          </a>
        );
      }
      last = m.index + token.length;
      idx++;
    }
    if (last < line.length) parts.push(line.slice(last));
    return <React.Fragment key={key}>{parts}</React.Fragment>;
  };

  while (i < lines.length) {
    const line = lines[i];

    if (line.startsWith("# ")) {
      nodes.push(<h1 key={i} className="text-2xl font-bold text-gray-900 mt-6 mb-3">{line.slice(2)}</h1>);
    } else if (line.startsWith("## ")) {
      nodes.push(<h2 key={i} className="text-xl font-semibold text-gray-800 mt-6 mb-2 border-b border-gray-200 pb-1">{line.slice(3)}</h2>);
    } else if (line.startsWith("### ")) {
      nodes.push(<h3 key={i} className="text-base font-semibold text-gray-800 mt-4 mb-1">{line.slice(4)}</h3>);
    } else if (line.startsWith("---")) {
      nodes.push(<hr key={i} className="border-gray-200 my-4" />);
    } else if (line.startsWith("- [ ] ") || line.startsWith("- [x] ")) {
      const checked = line.startsWith("- [x] ");
      nodes.push(
        <label key={i} className="flex items-start gap-2 text-sm text-gray-700 mb-1">
          <input type="checkbox" defaultChecked={checked} className="mt-0.5" readOnly />
          <span>{inlineFormat(line.slice(6), `cl-${i}`)}</span>
        </label>
      );
    } else if (line.startsWith("- ") || line.startsWith("* ")) {
      nodes.push(
        <li key={i} className="text-sm text-gray-700 mb-1 ml-4 list-disc">
          {inlineFormat(line.slice(2), `li-${i}`)}
        </li>
      );
    } else if (/^\d+\.\s/.test(line)) {
      nodes.push(
        <li key={i} className="text-sm text-gray-700 mb-1 ml-4 list-decimal">
          {inlineFormat(line.replace(/^\d+\.\s/, ""), `ol-${i}`)}
        </li>
      );
    } else if (line.startsWith("|")) {
      // Table
      const tableLines: string[] = [];
      while (i < lines.length && lines[i].startsWith("|")) {
        tableLines.push(lines[i]);
        i++;
      }
      const rows = tableLines.filter((l) => !l.match(/^\|[-| ]+\|$/));
      const [header, ...body] = rows;
      const parseCells = (row: string) =>
        row.split("|").slice(1, -1).map((c) => c.trim());
      nodes.push(
        <div key={`table-${i}`} className="overflow-x-auto my-4">
          <table className="min-w-full text-sm border border-gray-200 rounded-lg overflow-hidden">
            <thead className="bg-gray-50">
              <tr>
                {parseCells(header).map((cell, ci) => (
                  <th key={ci} className="px-4 py-2 text-left font-medium text-gray-700 border-b border-gray-200">
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {body.map((row, ri) => (
                <tr key={ri} className={ri % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                  {parseCells(row).map((cell, ci) => (
                    <td key={ci} className="px-4 py-2 text-gray-700 border-b border-gray-100">
                      {inlineFormat(cell, `td-${ri}-${ci}`)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      continue;
    } else if (line.trim() !== "") {
      nodes.push(
        <p key={i} className="text-sm text-gray-700 leading-relaxed mb-2">
          {inlineFormat(line, `p-${i}`)}
        </p>
      );
    }

    i++;
  }

  return nodes;
}

export default function MarkdownOutput({ content }: { content: string }) {
  return <div className="prose-sm max-w-none">{renderMarkdown(content)}</div>;
}
