import getApi from "@/api/api";
import PostType from "@/types/post";
import ClientHome from "../clientHome";
import PaginationType from "@/types/pagination";

export type HomeDataType = {
  posts: PostType[];
  pagination: PaginationType;
}

export default async function Home() {
  const api = await getApi('index');
  const data = api?.data as HomeDataType;

  return <ClientHome posts={data?.posts} pagination={data?.pagination} />;
}
