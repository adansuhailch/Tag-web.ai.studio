import React, { useEffect, useRef } from 'react';
import { basicSetup } from 'codemirror';
import { EditorState } from '@codemirror/state';
import { EditorView, keymap } from '@codemirror/view';
import { indentWithTab } from '@codemirror/commands';
import { html } from '@codemirror/lang-html';
import { css } from '@codemirror/lang-css';
import { javascript } from '@codemirror/lang-javascript';
import { oneDark } from '@codemirror/theme-one-dark';
import { TechType } from '../types/curriculum';
import { playSoftKeyClick } from '../utils/sound';

interface CodeMirrorEditorProps {
  value: string;
  onChange: (nextValue: string) => void;
  tech: TechType;
  typingSoundEnabled: boolean;
  onFocusChange?: (focused: boolean) => void;
}

const tagWebTheme = EditorView.theme({
  '&': {
    backgroundColor: '#080b10',
    color: '#f8fafc',
    fontSize: '13.5px',
    fontFamily: "'JetBrains Mono', ui-monospace, monospace",
    minHeight: '280px',
    maxHeight: '440px',
  },
  '.cm-scroller': {
    overflow: 'auto',
    lineHeight: '1.6',
  },
  '.cm-gutters': {
    backgroundColor: '#111b25',
    color: '#64748b',
    borderRight: '2px solid #344454',
  },
  '.cm-activeLine': {
    backgroundColor: 'rgba(100, 255, 218, 0.05)',
  },
  '.cm-activeLineGutter': {
    backgroundColor: '#192633',
    color: '#64ffda',
  },
});

export const CodeMirrorEditor: React.FC<CodeMirrorEditorProps> = ({
  value,
  onChange,
  tech,
  typingSoundEnabled,
  onFocusChange,
}) => {
  const hostRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<EditorView | null>(null);
  const onChangeRef = useRef(onChange);
  const soundRef = useRef(typingSoundEnabled);
  const onFocusRef = useRef(onFocusChange);

  onChangeRef.current = onChange;
  soundRef.current = typingSoundEnabled;
  onFocusRef.current = onFocusChange;

  useEffect(() => {
    const container = hostRef.current;
    if (!container) return;

    const langExtension =
      tech === 'javascript' && !value.trimStart().startsWith('<')
        ? javascript()
        : tech === 'css' && !value.trimStart().startsWith('<')
        ? css()
        : html();

    const state = EditorState.create({
      doc: value,
      extensions: [
        basicSetup,
        keymap.of([indentWithTab]),
        langExtension,
        oneDark,
        tagWebTheme,
        EditorView.lineWrapping,
        EditorView.updateListener.of((update) => {
          if (update.docChanged) {
            onChangeRef.current(update.state.doc.toString());
            if (soundRef.current) {
              playSoftKeyClick();
            }
          }
          if (update.focusChanged) {
            onFocusRef.current?.(update.view.hasFocus);
          }
        }),
      ],
    });

    const view = new EditorView({
      state,
      parent: container,
    });
    viewRef.current = view;

    return () => {
      view.destroy();
      viewRef.current = null;
    };
    // Recreate editor when language mode changes cleanly; doc updates handled below
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tech]);

  // Sync external Reset/Format changes into CodeMirror without losing cursor unnecessarily
  useEffect(() => {
    const view = viewRef.current;
    if (!view) return;
    const currentDoc = view.state.doc.toString();
    if (currentDoc !== value) {
      view.dispatch({
        changes: { from: 0, to: currentDoc.length, insert: value },
      });
    }
  }, [value]);

  return (
    <div
      ref={hostRef}
      aria-label="Interactive CodeMirror Code Editor"
      className="code-editor-host overflow-hidden rounded-lg border border-[#1e293b]"
    />
  );
};
