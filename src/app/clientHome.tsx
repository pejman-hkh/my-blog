"use client"

import { Pagination } from "@/components/pagination"
import Post from "@/components/ui/post"
import PaginationType from "@/types/pagination"
import PostType from "@/types/post"

export default function ClientHome({ posts, pagination }: { posts: PostType[], pagination: PaginationType }) {
    return <>

        {posts?.map(post =>
            <Post key={post?.id} post={post} />
        )}

        <Pagination pagination={pagination} path="/index" />
    </>
}