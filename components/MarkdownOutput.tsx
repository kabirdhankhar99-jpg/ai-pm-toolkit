"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { Components } from "react-markdown";

const components: Components = {
  h1: ({ children }) => (
    <h1 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100 mt-6 mb-3 first:mt-0">{children}</h1>
  ),
  h2: ({ children }) => (
    <h2 className="text-base font-semibold text-zinc-800 dark:text-zinc-200 mt-6 mb-2.5 pb-1.5 border-b border-zinc-200 dark:border-zinc-700 first:mt-0">{children}</h2>
  ),
  h3: ({ children }) => (
    <h3 className="text-sm font-semibold text-zinc-800 dark:text-zinc-200 mt-4 mb-1.5">{children}</h3>
  ),
  p: ({ children }) => (
    <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-3">{children}</p>
  ),
  ul: ({ children }) => (
    <ul className="my-2.5 space-y-1.5 ml-4">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="my-2.5 space-y-1.5 ml-4 list-decimal">{children}</ol>
  ),
  li: ({ children }) => (
    <li className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed list-disc marker:text-zinc-400 dark:marker:text-zinc-500 pl-0.5">{children}</li>
  ),
  strong: ({ children }) => (
    <strong className="font-semibold text-zinc-800 dark:text-zinc-200">{children}</strong>
  ),
  em: ({ children }) => (
    <em className="italic">{children}</em>
  ),
  code: ({ children, className }) => {
    const isBlock = Boolean(className?.includes("language-"));
    if (isBlock) {
      return (
        <code className="block bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3 leading-relaxed">
          {children}
        </code>
      );
    }
    return (
      <code className="bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 rounded px-1.5 py-0.5 text-xs font-mono">
        {children}
      </code>
    );
  },
  hr: () => <hr className="border-zinc-200 dark:border-zinc-700 my-5" />,
  blockquote: ({ children }) => (
    <blockquote className="border-l-2 border-zinc-300 dark:border-zinc-600 pl-4 my-3 text-zinc-500 dark:text-zinc-400 italic">
      {children}
    </blockquote>
  ),
  table: ({ children }) => (
    <div className="overflow-x-auto my-5 rounded-lg border border-zinc-200 dark:border-zinc-700">
      <table className="min-w-full text-sm">{children}</table>
    </div>
  ),
  thead: ({ children }) => (
    <thead className="bg-zinc-50 dark:bg-zinc-800 border-b border-zinc-200 dark:border-zinc-700">{children}</thead>
  ),
  tbody: ({ children }) => (
    <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">{children}</tbody>
  ),
  tr: ({ children }) => <tr className="hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors">{children}</tr>,
  th: ({ children }) => (
    <th className="px-4 py-2.5 text-left text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wide whitespace-nowrap">
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td className="px-4 py-3 text-zinc-600 dark:text-zinc-400 align-top">{children}</td>
  ),
  input: (props) =>
    props.type === "checkbox" ? (
      <input
        {...props}
        className="mr-2 rounded accent-indigo-600 dark:accent-indigo-400"
        readOnly
      />
    ) : (
      <input {...props} />
    ),
};

export default function MarkdownOutput({ content }: { content: string }) {
  return (
    <div className="min-w-0">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {content}
      </ReactMarkdown>
    </div>
  );
}
