'use client'

import DataContext, { DataContextType } from "@/context/data";
import ApiType from "@/types/api";
import { cookies } from "@/utils/helpers";
import { useRouter } from "next/navigation";
import { FormEvent, ReactNode, RefObject, useContext, useEffect, useRef, useState } from "react";

function getPathName() {
    if (typeof window == "undefined") return;

    let pathName = window.location.pathname

    if (pathName.slice(-1) !== '/')
        pathName += '/'
    return pathName
}

type Props = {
    children: ReactNode;
    fref?: RefObject<HTMLFormElement | null>;
    method?: string;
    action?: string;
    onSuccess?: (data: ApiType) => void;
    onStart?: () => void;
    onEnd?: () => void;
    className?: string;
    id?: string;
}

const Alert = ({ children, fref, type }: { children: ReactNode, fref?: RefObject<HTMLDivElement | null>, type: string }) => {
    return <div ref={fref} className={"alert alert-" + type}>
        {children}
    </div>
}


export default function Form({ children, fref, method, action, onSuccess, className, onStart, onEnd, id }: Props) {

    const baseUri = ''
    const apiUrl = process.env.NEXT_PUBLIC_API_URL;

    const [alertText, setAlertText1] = useState<string>("")
    const setAlertText = (a: string) => {
        if (typeof a == "string")
            setAlertText1(a)
        else
            setAlertText1(a)
    }

    const [alertType, setAlertType] = useState("")

    const formRef1 = useRef<HTMLFormElement>(null)
    const formRef = fref ?? formRef1
    const alertElement = useRef<HTMLDivElement>(null);
    const router = useRouter()

    const [csrf, setCsrf] = useState<string>("")

    useEffect(() => {
        setCsrf(Date.now().toString())
    }, [])

    const [sentForm, setSentForm] = useState<number>(0)

    useEffect(() => {
        if (sentForm > 0) {
            alertElement?.current?.scrollIntoView({ behavior: "smooth", block: "end", inline: "nearest" });
        }
    }, [sentForm])

    const context = useContext(DataContext) as DataContextType;

    const submitHandler = async (e: FormEvent<HTMLFormElement>) => {

        e.preventDefault();

        if (onStart) {
            onStart();
        }

        const dataForm = new FormData(formRef.current!);

        const method1 = method?.toLowerCase() ?? "post";

        if (method1 == "get") {
            let to = action + '?' + new URLSearchParams((dataForm as unknown as Record<string, string>) || {})
            if (action)
                to = baseUri + to
            context?.loading?.setLoading(true);
            router.push(to)
            return
        }

        let action1 = action ? action : getPathName();

        if (action)
            action1 = baseUri + action1

        const fetchParam = {
            method: method,
            body: dataForm
        }

        const cookie = await cookies()
        const auth = cookie.get("auth");
        if (auth) {
            dataForm.append("auth", auth)
        }

        try {
            context?.loading?.setLoading(true);
            const req = await fetch((apiUrl || "") + action1, fetchParam)
            context?.loading?.setLoading(false);
            if (req?.ok) {
                const fetchData = await req.json()

                if (fetchData.data?.auth)
                    localStorage.setItem('auth', fetchData.data?.auth);


                if (fetchData.status == 1)
                    setAlertType('success')
                else
                    setAlertType('danger')

                setAlertText(fetchData.msg)

                setSentForm(sentForm + 1)

                if (fetchData.status == 1) {

                    setCsrf("")

                    setTimeout(() => {
                        setCsrf(Date.now().toString())
                    }, 30000)

                    if (onSuccess) {
                        onSuccess(fetchData)
                    }
                }

            } else {
                setAlertType('danger')
                setAlertText(("Error in connect to api"))
            }

        } catch (e) {
            setAlertType('danger')
            setAlertText((e + "").replace(`TypeError: Failed to fetch`, `خطا در برقرار ارتباط با api`));
            // alert(e + (apiUrl || "") + action1);
        }

        if (onEnd) {
            onEnd();
        }
    }

    useEffect(() => {
        setAlertType("d-none")
    }, [action])

    return <form id={id} ref={formRef} className={className} onSubmit={submitHandler}><input type="hidden" name="client-csrf" value={csrf} /><Alert fref={alertElement} type={alertType}>{alertText}</Alert>{children}</form>
}