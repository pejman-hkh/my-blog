export default async function fetchApi(path: string, method = 'get', body: Record<string, string>, userOptions?: RequestInit) {
    let url: string

    const options: RequestInit = { cache: 'no-store' }

    if (method == "post") {
        const formData = new FormData()
        for (const key in body) {
            const value = body[key]
            formData.append(key, value)
        }
        options.method = "POST"
        options.body = formData
    }

    try {
        const response = await fetch(
            url = process.env.NEXT_PUBLIC_API_SERVER_URL
            + path + (method === 'get' ? (body && (path.match(/\?/) ? '&' : '?'))
                + new URLSearchParams(body) : ''),
            { ...options, ...userOptions }
        );

        console.log('urlllllllll', url);

        if (response?.ok) {
            return response.json()
        }

    } catch (e) {
        console.log(e);
    }

    return new Promise((resolve) => {
        resolve({ msg: 'خطا در برقراری ارتباط', status: 400, data: {} });
    })
}