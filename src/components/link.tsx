"use client"
import DataContext, { DataContextType } from "@/context/data";
import Link1 from "next/link";
import { ReactNode, useContext } from "react";

const getCurrentPath = () => {
    const path = window.location.pathname;
    const queryString = window.location.search;
    return path + queryString;
}

export default function Link({ children, href, onClick, ...props }: React.ComponentProps<'a'> & { children: ReactNode, href: string, onClick?: (e: React.MouseEvent<HTMLLinkElement>) => void }) {

    const context = useContext(DataContext) as DataContextType;
    return <Link1 onClick={(e) => {
        if (onClick) {
            onClick(e);
        }
        const path = getCurrentPath();

        if (href === path) {
            setTimeout(() => {
                context.loading.setLoading(false)
            }, 500);
        }

        context.loading.setLoading(true)
    }} href={href??""} {...props}>{children}</Link1>
}