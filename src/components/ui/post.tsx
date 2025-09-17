import PostType from "@/types/post";
import Link from "../link";
import { toPersianDate } from "@/utils/helpers";
import Markdown from "react-markdown";
import { useEffect, useRef } from "react";
import hljs from "highlight.js";
import remarkGfm from "remark-gfm";

export default function Post({ post }: { post: PostType }) {
    const postRef = useRef<HTMLElement>(null);

    useEffect(() => {
        postRef?.current?.querySelectorAll("pre").forEach(elm => hljs.highlightElement(elm))
    }, [])

    return <article ref={postRef} key={post?.id} className="bg-white shadow rounded-2xl p-6 border-r-4 border-blue-400 mb-4">
        <header className="flex justify-between items-center mb-4">
            <h1 className="font-bold text-xl"><Link href={"/" + (post?.url !== "" ? post?.url : "post/" + post?.id)}>{post?.title}</Link></h1>
            <span className="text-sm text-gray-400">{toPersianDate(post?.date)}</span>
            {post?.cats?.length > 0 && <div>
                {post?.cats?.map(cat => <span className="bg-blue-100 rounded-2xl p-2 text-blue-700 text-sm" key={cat?.id}>{cat?.title}</span>)}
            </div>}
        </header>
        <div className="space-y-3 leading-8">
            <Markdown remarkPlugins={[remarkGfm]}>{post?.note}</Markdown>
        </div>
    </article>
}