import getApi from "@/api/api";
import UserType from "@/types/user";
import { ReadonlyHeaders } from "next/dist/server/web/spec-extension/adapters/headers";
import { headers } from "next/headers";

export async function auth() {
    const data = await getApi("/data")

    const authUser = (data.data as { authUser: UserType })?.authUser
    return [data, authUser]
}

export function uniqid(prefix = "", random = false) {
    const sec = Date.now() * 1000 + Math.random() * 1000;
    const id = sec.toString(16).replace(/\./g, "").padEnd(14, "0");
    return `${prefix}${id}${random ? `.${Math.trunc(Math.random() * 100000000)}` : ""}`;
}

function beautifyPath(path: string) {

    if (path.slice(0, 1) !== '/')
        path = '/' + path;

    if (path.slice(-1) === '/')
        path = path.slice(0, -1);

    return path;
}

export async function getSearchParams(except = "") {
    const headersList: Promise<ReadonlyHeaders> = headers();
    const allHeaders = await headersList;
    try {
        const params = new URL(allHeaders.get("x-url") || "")?.searchParams;
        if (except) {
            params.delete(except);
        }
        const searchParams = params.toString();
        return searchParams;
    } catch (e) {
        return e;
    }

}

export async function getCurrentUrl() {
    const headersList: Promise<ReadonlyHeaders> = headers();
    const allHeaders = await headersList;
    let path = allHeaders.get("x-pathname") as string
    const searchParams = new URL(allHeaders.get("x-url") || "")?.searchParams.toString()
    path = beautifyPath(path);
    const params = searchParams && ((path.match(/\?/g) ? '&' : '?') + searchParams)
    return path.slice(1) + params
}

export async function getCurrentAgent() {
    const headersList = headers();
    const allHeaders = await headersList;
    const ip = allHeaders.get("x-forwarded-for") as string
    const agent = allHeaders.get("user-agent") as string

    return { ip, agent };
}