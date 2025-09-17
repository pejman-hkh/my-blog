import getApi from "@/api/api";

import UserType from "@/types/user";
import ClientLayout from "./clientLayout";
import CatType from "@/types/cat";
import CommentType from "@/types/comment";
import PostType from "@/types/post";
import MenuType from "@/types/menu";
import SettingType from "@/types/setting";

type DataType = {
    cats: CatType[];
    lastComments: CommentType[];
    lastPosts: PostType[];
    menus: MenuType[];
    settings: SettingType;
    user: UserType;
}
export default async function BaseLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const api = await getApi('data');
    const data = api?.data as DataType;

    return <ClientLayout cats={data?.cats} lastPosts={data?.lastPosts} settings={data?.settings} menus={data?.menus}>{children}</ClientLayout>
}