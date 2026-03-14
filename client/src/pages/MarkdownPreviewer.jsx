import { useState, useMemo } from 'react';
import { marked } from 'marked';

const DEFAULT_MD = `# Hello Markdown

This is a **live preview**. Try editing!

- Item one
- Item two

\`\`\`js
console.log("Hello world");
\`\`\`
`;

export default function MarkdownPreviewer() {
  const [md, setMd] = useState(DEFAULT_MD);

  const html = useMemo(() => {
    marked.setOptions({ breaks: true, gfm: true });
    return marked.parse(md);
  }, [md]);

  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Markdown Previewer</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <p className="text-xs font-semibold uppercase text-gray-500 mb-2">Editor</p>
          <textarea
            className="w-full h-[28rem] p-3 rounded-lg bg-gray-800 border border-gray-700 font-mono text-sm focus:outline-none focus:border-indigo-500 resize-y"
            value={md}
            onChange={(e) => setMd(e.target.value)}
          />
        </div>
        <div>
          <p className="text-xs font-semibold uppercase text-gray-500 mb-2">Preview</p>
          <div
            className="prose prose-invert prose-sm max-w-none h-[28rem] overflow-y-auto p-3 rounded-lg bg-gray-800 border border-gray-700"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        </div>
      </div>
    </div>
  );
}
