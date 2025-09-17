"use client"

import Link from "@/components/link";
import DataContext from "@/context/data";
import CatType from "@/types/cat";
import MenuType from "@/types/menu";
import PostType from "@/types/post";
import SettingType from "@/types/setting";
import 'highlight.js/styles/github.css';
import { ReactNode, useState } from "react";
import "../vazir/Vazirmatn-font-face.css";

export function LeftSide({ settings, cats }: { settings: SettingType, cats: CatType[] }) {

    return <>
        {/* Sidebar */}
        <aside className="w-full md:w-1/4 space-y-6 mb-4">
            <div className="bg-white shadow rounded-2xl p-6 text-center">
                <img src="https://cdn-icons-png.flaticon.com/512/145/145867.png" alt="avatar" className="w-24 h-24 mx-auto rounded-full" />
                <h2 className="mt-4 font-bold">{settings?.name}</h2>
                <p className="text-sm text-gray-500 mt-1">{settings?.desc}</p>
                <div className="flex justify-center space-x-3 space-x-reverse mt-4">
                    <a href="https://www.linkedin.com/in/pejman-hkh" className="text-gray-600 hover:text-blue-600"><i className="fab fa-linkedin" /> in</a>
                    <a href="https://github.com/pejman-hkh" className="text-gray-600 hover:text-gray-800"><i className="fab fa-github" /> git</a>

                </div>
                <div className="flex justify-around mt-6 text-sm">
                    <Link href={"/resum"} className="flex items-center gap-1 hover:text-blue-600" title=""> 📄 رزومه من</Link>
                    <Link href={"/contact"} className="flex items-center gap-1 hover:text-blue-600" title=""> ✉️ تماس با من</Link>

                </div>
            </div>
            <div className="bg-white shadow rounded-2xl p-4">
                <h3 className="font-semibold border-b border-gray-100 pb-2 mb-3">دسته بندی</h3>
                <ul className="space-y-2 text-sm">
                    {cats?.map(cat =>
                        <li key={cat.id}><Link className="flex items-center justify-between hover:text-blue-600" href={`/index/cat/${cat.id}`} title={cat.title}>{cat.title} <span className="w-2 h-2 bg-blue-500 rounded-full" /></Link></li>
                    )}

                </ul>
            </div>
        </aside>

    </>;
}

export function Header({ menus }: { menus: MenuType[] }) {

    return (<>
        <header className="bg-white shadow-sm">
            <div className="container mx-auto flex justify-between items-center py-4 px-6">
                <Link href="/" className="text-lg font-bold">PEJI.IR</Link>
                <nav className="space-x-6 space-x-reverse">
                    <ul className="flex space-x-3">

                        {menus?.map((menu) =>
                            <li className="" key={menu.id}><Link className="hover:text-blue-600" href={"/" + menu.url} title={menu.title}>{menu.title}</Link></li>
                        )}
                    </ul>

                </nav>
            </div>
        </header>
    </>);

}


export function Footer({ lastPosts, settings }: { lastPosts: PostType[], settings: SettingType }) {

    return (
        <div>
            <footer className="bg-white mt-12">
                <div className="container mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-2 gap-8 text-center md:text-right">
                    {/* درباره من */}
                    <div className="space-y-3">
                        <div className="flex flex-col items-center md:items-start">
                            <div className="text-3xl mb-2">🏠</div>
                            <h3 className="font-semibold">درباره من :</h3>
                            <p className="text-gray-500 text-sm">
                                {settings?.desc}
                            </p>
                        </div>
                        <div className="flex justify-center md:justify-start space-x-4 space-x-reverse mt-4">
                            <a href="https://www.linkedin.com/in/pejman-hkh" className="text-gray-600 hover:text-blue-600"><i className="fab fa-linkedin" /> in</a>
                            <a href="https://github.com/pejman-hkh" className="text-gray-600 hover:text-gray-800"><i className="fab fa-github" /> git</a>
                        </div>
                    </div>
                    {/* آخرین پست ها */}
                    <div className="space-y-3">
                        <h3 className="font-semibold mb-4">آخرین پست ها</h3>
                        <ul className="space-y-2 text-sm">

                            {lastPosts?.map(post =>
                                <li className="" key={post.id}>
                                    <h4><Link className="hover:text-blue-600" href={"/" + (post.url !== "" ? post?.url : "post/" + post?.id)} title={post.title}>{post.title}</Link></h4>

                                </li>
                            )}

                        </ul>
                    </div>
                </div>
                <div className="border-t text-center py-4 text-xs text-gray-400">
                    © 2025 - همه حقوق محفوظ است
                </div>
            </footer>
        </div>
    );
}

export default function ClientLayout({ children, lastPosts, menus, settings, cats }: { children: ReactNode, lastPosts: PostType[], menus: MenuType[], settings: SettingType, cats: CatType[] }) {

    const [loading, setLoading] = useState(false);
    const dataContext = { loading: { loading, setLoading } };

    return (
        <DataContext value={dataContext}>
            <Header menus={menus} />
            <main className="container mx-auto flex flex-col mt-6 px-6 md:flex-row md:w-5/7">
                <LeftSide settings={settings} cats={cats} />
                <section className="w-full md:w-3/4 md:px-6">{children}</section>
            </main>
            <Footer lastPosts={lastPosts} settings={settings} />
        </DataContext>
    );
}
