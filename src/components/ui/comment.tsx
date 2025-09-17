"use client"
import CommentType from "@/types/comment";
import { toPersianDate } from "@/utils/helpers";
import { RefObject } from "react";
import Markdown from "react-markdown";

export default function Comment({ comment, commentForm }: { comment: CommentType, commentForm: RefObject<HTMLFormElement | null> }) {
    const clickHandler = () => {
        const form = commentForm?.current;
        if (form) {
            const input = form?.querySelector("input[name='parentid']") as HTMLInputElement;
            if (input) {
                input.value = comment?.id.toString();
            }
            form?.scrollIntoView({ behavior: "smooth", block: "start", inline: "nearest" });
        }
    }

    return <>
        <article className="bg-white shadow rounded-2xl p-6 border-r-4 border-blue-400 mb-4">
            <header className="flex justify-between items-center mb-4">
                <h1 className="font-bold text-xl">{comment?.name}</h1>
                <div className="text-sm text-gray-400">
                    {toPersianDate(comment?.date)}
                    <button className="me-2 text-blue-400 cursor-pointer" onClick={clickHandler}>پاسخ</button>
                </div>
            </header>
            <div className="space-y-3 leading-8">
                <Markdown>{comment?.note}</Markdown>
            </div>
            {comment?.answers?.length > 0 && <div className="border-t border-gray-200 mt-4 p-4">
                {comment?.answers?.map(answer => <div key={answer?.id}><Markdown>{answer?.note}</Markdown></div>)}
            </div>}
        </article>
    </>
}