import PostType from "@/types/post";
import PostClient from "../../[post]/client";

export default function ClientPost({ post }: { post: PostType }) {
    return <PostClient post={post} />
}