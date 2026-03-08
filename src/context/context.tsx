"use client"
import axios from "axios";
import { createContext, useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export interface RegisterData {
    name: string,
    email: string,
    password: string
};

export interface LoginType {
    email: string,
    password: string
}

export interface AppContextType {
    registerUser : (formData: RegisterData) => void;
    loginUser: (formData : LoginType) => void,
    message: string,
    fetchUser: () => void;
    user: UserData | null;
    logout: () => void;
}

export interface UserData {
    name: string,
    email: string,
    role: string
}

const AppContext = createContext<AppContextType | null>(null);

const ContextProvider = ({children} : {children:React.ReactNode}) => {

    const route = useRouter();

    const [loading,setLoading] = useState<boolean>(false);

    const [message,setMessage] = useState<string>("");

    const [user,setUser] = useState<UserData | null>(null)

    const registerUser = async (formData: RegisterData) => {
        setLoading(true);
        try{

            const res = await axios.post(`${process.env.NEXT_PUBLIC_BASE_URL}/api/auth/register`,formData);
            if(res.status === 201 || res.status === 200){
                route.push("/auth/login");
                setLoading(false);
            }
        }catch(error:any){
            const errMsg =
        error.response?.data?.message || "Something went wrong";
        setLoading(false);
        }
    };

    const loginUser = async (formData: LoginType) => {
        setLoading(true);
        try{

            const res = await axios.post(`${process.env.NEXT_PUBLIC_BASE_URL}/api/auth/login`,formData);
            if(res.status === 200 || res.status === 201){
                route.push("/");
                setLoading(false);
                fetchUser();
            }

        }catch(error:any){
            const errMsg = error.response?.data?.message || "Something went wrong";
            setLoading(false);
        }
    }

    const logout = async () => {
        try{

            const res = await axios.get(`${process.env.NEXT_PUBLIC_BASE_URL}/api/auth/logout`);
            if(res.status === 200 || res.status === 201){
                route.push("/");
                setLoading(false);
                setUser(null)
                fetchUser();
            }

        }catch(error:any){
            const errMsg = error.response?.data?.message || "Something went wrong";
            setLoading(false);
        }
    }

    const fetchUser = async () => {
        setLoading(true);
        try{
            const res = await axios.get(`${process.env.NEXT_PUBLIC_BASE_URL}/api/auth/user`);
            if(res.status === 200 || res.status === 201){
                setLoading(false);
                setUser(res.data)
            }
        }catch(error:any){
            const errMsg = error.response?.data?.message || "Something went wrong";
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchUser();
    },[]);

    return (
        <AppContext.Provider value={{registerUser,message,loginUser,logout,fetchUser,user}}>
            {children}
        </AppContext.Provider>
    )
}

export const useAppContext = () => {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error("useAppContext must be used within ContextProvider");
  }

  return context;
};
export default ContextProvider;