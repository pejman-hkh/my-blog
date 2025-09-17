import getApi from "@/api/api";
import ClientHome from "@/app/clientHome";
import { getCurrentUrl } from "@/utils/utils";

import { notFound } from "next/navigation";
import { HomeDataType } from "../page";

export default async function Index() {
    const api = await getApi(await getCurrentUrl())
    if(api?.status === 400) {
        return notFound()
    }
    const data = api?.data as HomeDataType

    return <ClientHome posts={data?.posts} pagination={data?.pagination} />
}