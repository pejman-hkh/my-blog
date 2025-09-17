"use client"
import UserType from "@/types/user";
import { createContext, Dispatch, SetStateAction } from "react";

export type DataContextType = {
    loading: { loading: boolean, setLoading: Dispatch<SetStateAction<boolean>> };
    user: UserType;
}

const DataContext = createContext({});
export default DataContext;