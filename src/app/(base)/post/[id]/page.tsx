import getApi from "@/api/api";
import PostType from "@/types/post";
import ClientPost from "./client";

export default async function Post({ params }: { params: Promise<{ id: number }> }) {
    const { id } = await params;

    const api = await getApi('post?id=' + id);
    const data = api?.data as { post: PostType }
    return <ClientPost post={data?.post} />
}