'use client'
// InitializedMDXEditor.tsx
import '@mdxeditor/editor/style.css'
import { useState, type ForwardedRef } from 'react'
import {
    headingsPlugin,
    listsPlugin,
    quotePlugin,
    thematicBreakPlugin,
    markdownShortcutPlugin,
    MDXEditor,
    type MDXEditorMethods,
    type MDXEditorProps,
    UndoRedo,
    BoldItalicUnderlineToggles,
    toolbarPlugin
} from '@mdxeditor/editor'

// Only import this to the next file
export default function MDEditor({
    editorRef,
    name,
    ...props
}: { editorRef?: ForwardedRef<MDXEditorMethods> | null, name: string } & MDXEditorProps) {
    const [value, setValue] = useState("")
    return (<>
        <MDXEditor
            onChange={(markdown) => setValue(markdown)}
            plugins={[
                toolbarPlugin({
                    toolbarClassName: 'my-classname',
                    toolbarContents: () => (
                        <>
                            <UndoRedo />
                            <BoldItalicUnderlineToggles />
                        </>
                    )
                }),
                // Example Plugin Usage
                headingsPlugin(),
                listsPlugin(),
                quotePlugin(),
                thematicBreakPlugin(),
                markdownShortcutPlugin()
            ]}
            {...props}
            ref={editorRef}
        />
        <textarea name={name} className="hidden" defaultValue={value} />
    </>
    )
}