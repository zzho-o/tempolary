"use client";

import { useEditor, EditorContent, Editor, useEditorState } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import Underline from "@tiptap/extension-underline";
import Placeholder from "@tiptap/extension-placeholder";
import { Color, TextStyleKit } from "@tiptap/extension-text-style";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";
import { useRef } from "react";
import { Separator } from "../ui/separator";
import FontSelector from "./components/fontSelector";
import { fontSizeOptions } from "./options";
import { toast } from "sonner";

interface EditorProps {
  content?: string;
  onChange?: (content: string) => void;
  placeholder?: string;
  className?: string;
  onImageUpload?: (file: File) => Promise<{ url: string }> | undefined;
}

const LxpEditor = ({ content = "", onChange, placeholder = "내용을 입력해주세요", className, onImageUpload }: EditorProps) => {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Image,
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          class: "text-blue-500 underline",
        },
      }),
      Underline,
      Placeholder.configure({
        placeholder,
      }),
      TextStyleKit,
      Color,
    ],
    content,
    onUpdate: ({ editor }) => {
      onChange?.(editor.getHTML());
    },
    onCreate: ({ editor }) => {
      editor.chain().focus().setFontSize("12px").run();
    },
    editorProps: {
      attributes: {
        class: "prose max-w-none focus:outline-none min-h-[250px] lg:min-h-[480px] text-[13px] leading-[1.385] tracking-[1.94%] font-normal",
      },
    },
    immediatelyRender: true,
  });

  if (!editor) {
    return null;
  }

  return (
    <div className={cn("w-full", className)}>
      <EditorToolbar editor={editor} onImageUpload={onImageUpload} />
      <Separator />
      <div className="rounded-b-[8px] border border-t-0 border-[#DBDCDF] bg-white h-[270px] lg:h-[500px] overflow-y-auto">
        {/* <FloatingMenu editor={editor} >
          <EditorToolbar editor={editor}/>
        </FloatingMenu> */}
        {/* <BubbleMenu editor={editor} /> */}
        <EditorContent editor={editor} className="px-[14px] py-[12px] h-full" content={content} />
      </div>
    </div>
  );
};

const EditorToolbar = ({ editor, onImageUpload }: { editor: Editor; onImageUpload?: (file: File) => Promise<{ url: string }> | undefined }) => {
  const editorState = useEditorState({
    editor,
    selector: (ctx) => {
      return {
        isBold: ctx.editor.isActive("bold"),
        canBold: ctx.editor.can().chain().focus().toggleBold().run(),
        isItalic: ctx.editor.isActive("italic"),
        canItalic: ctx.editor.can().chain().focus().toggleItalic().run(),
        isUnderline: ctx.editor.isActive("underline"),
        canUnderline: ctx.editor.can().chain().focus().toggleUnderline().run(),
        isStrike: ctx.editor.isActive("strike"),
        canStrike: ctx.editor.can().chain().focus().toggleStrike().run(),
        isCode: ctx.editor.isActive("code"),
        canCode: ctx.editor.can().chain().focus().toggleCode().run(),
        canClearMarks: ctx.editor.can().chain().focus().unsetAllMarks().run(),
        isParagraph: ctx.editor.isActive("paragraph"),
        isHeading1: ctx.editor.isActive("heading", { level: 1 }),
        isHeading2: ctx.editor.isActive("heading", { level: 2 }),
        isHeading3: ctx.editor.isActive("heading", { level: 3 }),
        isHeading4: ctx.editor.isActive("heading", { level: 4 }),
        isHeading5: ctx.editor.isActive("heading", { level: 5 }),
        isHeading6: ctx.editor.isActive("heading", { level: 6 }),
        isBulletList: ctx.editor.isActive("bulletList"),
        isOrderedList: ctx.editor.isActive("orderedList"),
        isCodeBlock: ctx.editor.isActive("codeBlock"),
        isBlockquote: ctx.editor.isActive("blockquote"),
        canUndo: ctx.editor.can().chain().focus().undo().run(),
        canRedo: ctx.editor.can().chain().focus().redo().run(),
        fontSize: ctx.editor.getAttributes("textStyle")?.fontSize,
        color: ctx.editor.getAttributes("textStyle")?.color,
      };
    },
  });

  const getButtonClass = (isActive: boolean) => {
    return cn(isActive && "bg-gray-100");
  };

  const imageInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && onImageUpload && editor) {
      try {
        const res = await onImageUpload(file);
        const url = res?.url;
        if (url) {
          editor.chain().focus().setImage({ src: url }).run();
        }
      } catch (error) {
        toast.error("이미지 업로드 실패");
        console.error("이미지 업로드 실패:", error);
      }
    }
  };

  const handleImageClick = () => {
    imageInputRef.current?.click();
  };

  if (!editor) {
    return null;
  }

  return (
    <div className="flex h-8 items-center gap-1 rounded-t-[8px] border-x border-t border-[#DBDCDF] bg-white px-3 control-group">
      <div className="flex items-center font-group">
        <FontSelector
          options={fontSizeOptions}
          onChange={(value) => {
            editor.chain().focus().setFontSize(value).run();
          }}
          value={editorState.fontSize}
          editor={editor}
        />
      </div>
      <div className="flex items-center button-group">
        <Button
          type="button"
          variant="ghost"
          size="tiny"
          onClick={() => {
            editor.chain().focus().toggleBold().run();
          }}
          className={getButtonClass(editorState.isBold)}
          disabled={!editorState.canBold}>
          <b className="text-xs">B</b>
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="tiny"
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={getButtonClass(editorState.isItalic)}>
          <i className="text-xs">I</i>
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="tiny"
          onClick={() => editor.chain().focus().toggleUnderline().run()}
          className={getButtonClass(editorState.isUnderline)}>
          <u className="text-xs">U</u>
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="tiny"
          onClick={() => editor.chain().focus().toggleStrike().run()}
          className={getButtonClass(editorState.isStrike)}>
          <s className="text-xs">S</s>
        </Button>
        <div className="mx-2 h-4 w-[1px] bg-[#DBDCDF]" />
        <Button type="button" variant="ghost" size="tiny" onClick={handleImageClick}>
          <svg width="12" height="12" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-[#46474C]">
            <path
              d="M21 19V5C21 3.9 20.1 3 19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19ZM8.5 13.5L11 16.51L14.5 12L19 18H5L8.5 13.5Z"
              fill="currentColor"
            />
          </svg>
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="tiny"
          onClick={() => {
            const url = window.prompt("링크를 입력하세요:");
            if (url) {
              editor.chain().focus().setLink({ href: url }).run();
            }
          }}>
          <svg width="16" height="16" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-[#46474C]">
            <path
              d="M3.9 12C3.9 10.29 5.29 8.9 7 8.9H11V7H7C4.24 7 2 9.24 2 12C2 14.76 4.24 17 7 17H11V15.1H7C5.29 15.1 3.9 13.71 3.9 12ZM8 13H16V11H8V13ZM17 7H13V8.9H17C18.71 8.9 20.1 10.29 20.1 12C20.1 13.71 18.71 15.1 17 15.1H13V17H17C19.76 17 22 14.76 22 12C22 9.24 19.76 7 17 7Z"
              fill="currentColor"
            />
          </svg>
        </Button>
        <input
          type="file"
          ref={imageInputRef}
          onChange={(e) => {
            handleImageUpload(e);
            e.target.value = "";
          }}
          accept="image/png, image/jpeg, image/jpg"
          className="hidden"
        />
      </div>
    </div>
  );
};

export default LxpEditor;
