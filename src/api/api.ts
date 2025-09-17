import ApiType from "@/types/api";
import fetchApi from "@/utils/api"
import { getCurrentAgent } from "@/utils/utils";
import { cookies } from "next/headers"

export default async function getApi(path: string, method = 'get', userParams?: unknown, options: RequestInit = {}): Promise<ApiType> {
    const cookie = await cookies();

    let params: unknown;

    if (method == 'get') {
        params = new URLSearchParams(path);
    } else {
        params = userParams;
    }

    const body = { ...(params as object), 'auth': cookie.get("auth")?.value || "" };

    const { agent, ip } = await getCurrentAgent();

    const headers = {
        'X-Forwarded-For': ip || '',
        'User-Agent': agent || '',
    }

    options.headers = headers;

    return await fetchApi(path, method, body, options);
}