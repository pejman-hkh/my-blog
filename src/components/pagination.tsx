"use client"
import PaginationType from "@/types/pagination";
import { forloop } from "@/utils/helpers";
import { useSearchParams } from "next/navigation";
import Link from "./link";

export function Pagination({ pagination, path }: { pagination: PaginationType, path: string }) {

    const searchParams = useSearchParams();

    const filteredParams = new URLSearchParams();

    searchParams.forEach((value, key) => {
        if (key !== 'page') {
            filteredParams.append(key, value);
        }
    });

    const qsParams = filteredParams.toString();
    const qs = qsParams ? "&" + qsParams : "";

    return <div className="flex justify-center items-center space-x-2 space-x-reverse mt-6">

        <Link href={path + "/" + "page/" + pagination.prev + qs} className="bg-white shadow-2xl px-3 py-1 border border-gray-300 rounded-full hover:bg-gray-100">قبلی</Link>

        {pagination?.end >= 10 && <>
            <Link href={path + "/" + "page/1" + qs} className="bg-white shadow-2xl px-3 py-1 border border-gray-300 rounded-full hover:bg-gray-100">1</Link>
            <span className="px-3 py-1">...</span>
        </>}


        {forloop(pagination.start, pagination.end, (i) => {
            return <Link key={i} className={`bg-white shadow-2xl px-3 py-1 border border-gray-300 rounded-full hover:bg-gray-100 ${(pagination?.current === i ? '!bg-blue-800 text-white border-0' : '')}`} href={path + "/" + "page/" + i + qs}>{i}</Link>
        })}

        {pagination?.end >= 5 && pagination?.current <= pagination?.end - 4 && <><span className="px-3 py-1">...</span>
            <Link href={path + "/" + "page/" + pagination.endPage + qs} className="bg-white shadow-2xl px-3 py-1 border border-gray-300 rounded-full hover:bg-gray-100">{pagination.endPage}</Link></>}

        <Link href={path + "/" + "page/" + pagination.next + qs} className="bg-white shadow-2xl px-3 py-1 border border-gray-300 rounded-full hover:bg-gray-100">بعدی</Link>
    </div>

}
