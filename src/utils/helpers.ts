import { ReactNode } from "react";

export const forloop = (from: number, to: number, callback: (i: number) => ReactNode) => {
    const ret = []
    for (let i = from; i <= to; i++) {
        ret.push(callback(i));
    }
    return ret;
}

export function toPersianDigits(input: string | number): string {
    const enToFaDigits: Record<string, string> = {
        '0': '۰',
        '1': '۱',
        '2': '۲',
        '3': '۳',
        '4': '۴',
        '5': '۵',
        '6': '۶',
        '7': '۷',
        '8': '۸',
        '9': '۹',
    };

    return input.toString().replace(/[0-9]/g, digit => enToFaDigits[digit]);
}

export const toDate = (timestamp: number) => {
    return new Date(timestamp * 1000);
}

export const toPersianDate = (timestamp: number, formatOptions: Intl.DateTimeFormatOptions = {
    dateStyle: "full",
    timeStyle: "short",
}) => {
    try {
        const date = toDate(timestamp)
        const formatted = new Intl.DateTimeFormat("fa-IR", formatOptions ?? {
            dateStyle: "full",
            timeStyle: "short",
        }).format(date);
        return formatted;
    } catch (e) {
        console.log(e);
        return "";
    }


}

export const formatPrice = (value: number | string): string => {
    return Number(value).toLocaleString("en-US");
}

export function debounce<Args extends readonly unknown[], R>(
    callback: (...args: Args) => R,
    delay = 800
): (...args: Args) => void {
    let timeout: ReturnType<typeof setTimeout>;

    return (...args: Args): void => {
        clearTimeout(timeout);
        timeout = setTimeout(() => {
            callback(...args);
        }, delay);
    };
}

export function formatBytes(bytes: number, decimals = 2) {
    if (!+bytes) return '0 ' + ("Bytes")

    const k = 1024
    const dm = decimals < 0 ? 0 : decimals
    const sizes = ['Bytes', 'KiB', 'MiB', 'GiB', 'TiB', 'PiB', 'EiB', 'ZiB', 'YiB']

    const i = Math.floor(Math.log(bytes) / Math.log(k))

    return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`
}

export function decodeHTML(str: string): string {
    return str
        .replace(/&apos;/g, "'")
        .replace(/&quot;/g, '"')
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&#039;/g, "'");
}

export const cookies = async () => ({
    get(name: string): string | null {
        const nameEQ = name + '=';
        const ca = document.cookie.split(';');
        for (let c of ca) {
            c = c.trim();
            if (c.indexOf(nameEQ) === 0) {
                return decodeURIComponent(c.substring(nameEQ.length));
            }
        }
        return null;
    },
    set(name: string, value: string, options?: { days?: number; path?: string }) {
        let cookieStr = `${name}=${encodeURIComponent(value)}`;

        if (options?.days) {
            const expires = new Date();
            expires.setTime(expires.getTime() + options.days * 86400000);
            cookieStr += `; expires=${expires.toUTCString()}`;
        }

        cookieStr += `; path=${options?.path || '/'}`;
        document.cookie = cookieStr;
    },

    delete(name: string) {
        document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
    }
});
