"use client"
import ApiType from "@/types/api";
import fetchApi from "@/utils/api";
import { cookies } from "@/utils/helpers";

export default async function clientApi(path: string, method = 'get', userParams?: unknown): Promise<ApiType> {
    const cookie = await cookies();

    let params: unknown;

    if (method == 'get') {
        params = new URLSearchParams(path);
    } else {
        params = userParams;
    }

    const body = { ...(params as object), 'auth': cookie.get("auth") || "" }

    return await fetchApi(path, method, body);
}