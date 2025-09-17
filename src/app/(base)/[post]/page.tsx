import getApi from "@/api/api";
import PostClient from "./client";
import PostType from "@/types/post";
import { notFound } from "next/navigation";

export default async function Post({ params }: { params: Promise<{ post: string }> }) {
  const { post } = await params;
  const api = await getApi('post?url=' + encodeURIComponent(post));
  const data = api?.data as { post: PostType }
  if (!data?.post?.id) {
    return notFound();
  }
  return <PostClient post={data?.post} />
}
