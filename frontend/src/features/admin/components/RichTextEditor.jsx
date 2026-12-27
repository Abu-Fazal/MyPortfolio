import React, { useEffect } from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { Button } from "../../../design-system/atoms/Button.jsx";
import { sanitizeHtml } from "../../../shared/utils/sanitize-html.js";

const TOOLBAR_ACTIONS = [
  { label: "Bold", run: (editor) => editor.chain().focus().toggleBold().run(), active: (editor) => editor.isActive("bold") },
  { label: "Italic", run: (editor) => editor.chain().focus().toggleItalic().run(), active: (editor) => editor.isActive("italic") },
  { label: "Heading", run: (editor) => editor.chain().focus().toggleHeading({ level: 2 }).run(), active: (editor) => editor.isActive("heading", { level: 2 }) },
  { label: "Bullet list", run: (editor) => editor.chain().focus().toggleBulletList().run(), active: (editor) => editor.isActive("bulletList") },
  { label: "Numbered list", run: (editor) => editor.chain().focus().toggleOrderedList().run(), active: (editor) => editor.isActive("orderedList") },
  { label: "Code block", run: (editor) => editor.chain().focus().toggleCodeBlock().run(), active: (editor) => editor.isActive("codeBlock") }
];

export function RichTextEditor({ id, label, value, onChange, required = false }) {
  const editor = useEditor({
    extensions: [StarterKit],
    content: sanitizeHtml(value || ""),
    immediatelyRender: false,
    onUpdate: ({ editor: currentEditor }) => onChange(sanitizeHtml(currentEditor.getHTML()))
  });

  useEffect(() => {
    if (!editor || editor.isFocused) return;
    const safeValue = sanitizeHtml(value || "");
    if (safeValue !== editor.getHTML()) editor.commands.setContent(safeValue, { emitUpdate: false });
  }, [editor, value]);

  return (
    <div className="flex min-w-0 flex-col gap-space-1">
      <label htmlFor={id} className="font-code-sm font-semibold text-mono-coal-500 dark:text-mono-grey-100">
        {label}{required ? " *" : ""}
      </label>
      <div className="flex flex-wrap gap-space-1 border border-mono-grey-200 bg-mono-grey-50 p-space-2 dark:border-mono-grey-700 dark:bg-mono-coal-700" aria-label={`${label} formatting tools`}>
        {editor ? TOOLBAR_ACTIONS.map((action) => (
          <Button key={action.label} type="button" size="sm" variant={action.active(editor) ? "solid" : "outline"} onClick={() => action.run(editor)} aria-pressed={action.active(editor)}>
            {action.label}
          </Button>
        )) : null}
      </div>
      <EditorContent
        editor={editor}
        id={id}
        aria-label={label}
        className="min-h-64 rounded border border-mono-grey-200 bg-white p-space-3 text-mono-coal-500 focus-within:border-mono-coal-500 dark:border-mono-grey-700 dark:bg-mono-coal-600 dark:text-white [&_.tiptap]:min-h-56 [&_.tiptap]:outline-none [&_h2]:my-space-3 [&_h2]:text-lg [&_h2]:font-semibold [&_p]:my-space-2 [&_pre]:overflow-x-auto [&_pre]:bg-mono-grey-100 [&_pre]:p-space-3 [&_ul]:list-disc [&_ul]:pl-space-5 [&_ol]:list-decimal [&_ol]:pl-space-5"
      />
      <p className="font-body-sm text-mono-grey-400 dark:text-mono-grey-300">Content is sanitized before it is saved.</p>
    </div>
  );
}

export default RichTextEditor;
