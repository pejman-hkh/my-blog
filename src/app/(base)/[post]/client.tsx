"use client"

import Form from "@/components/form"
import Comment from "@/components/ui/comment"
import Post from "@/components/ui/post"
import PostType from "@/types/post"
import dynamic from "next/dynamic"
import { useRef } from "react"

const MDEditor = dynamic(() => import('@/components/mdeditor'), {
    // Make sure we turn SSR off
    ssr: false
})


export default function PostClient({ post }: { post: PostType }) {
    const commentFormRef = useRef<HTMLFormElement>(null);
    return <>
        <Post post={post} />

        <article key={post?.id} className="bg-white shadow rounded-2xl p-6 border-r-4 border-green-400 mb-4">
            <Form fref={commentFormRef} id="commentForm" method="post" action="comment">
                <input type="hidden" name="itemid" defaultValue={post?.id} />
                <input type="hidden" name="parentid" defaultValue="" />
                <div className="mt-10 grid">
                    <div>
                        <label htmlFor="name" className="block text-sm/6 font-medium text-gray-900">نام</label>
                        <div className="mt-2">
                            <input id="name" type="text" name="name" placeholder="نام" className="block min-w-0 grow bg-white py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-none sm:text-sm/6 border-b border-gray-500 w-full" />
                        </div>
                    </div>
                    <div>
                        <label htmlFor="email" className="p-2 block text-sm/6 font-medium text-gray-900">ایمیل</label>
                        <div className="mt-2">
                            <input id="email" type="text" name="email" placeholder="ایمیل" className="p-2 block min-w-0 grow bg-white py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-none sm:text-sm/6 border-b border-gray-500 w-full" />
                        </div>
                    </div>
                    <div>
                        <label htmlFor="email" className="p-2 block text-sm/6 font-medium text-gray-900">متن</label>
                        <div className="mt-2">
                            <MDEditor name="note" markdown="" />
                        </div>
                    </div>
                    <div>
                        <button className="bg-blue-500 text-white py-2 px-4 shadow-2xl rounded-2xl cursor-pointer">ارسال</button>
                    </div>
                </div>

            </Form>
        </article>
        {post?.comments?.map(comment => <Comment commentForm={commentFormRef} key={comment?.id} comment={comment} />)}
    </>
}