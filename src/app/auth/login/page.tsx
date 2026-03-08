"use client"
import React, { useState } from 'react'
import { Bai_Jamjuree } from "next/font/google";
import Link from 'next/link';
import { useAppContext } from '@/context/context';

const bai_Jamjuree = Bai_Jamjuree({
     weight: ["200" , "300" , "400" ,"500" , "600" ,"700"],
     subsets:["latin"]
})

const Login = () => {

    const [formData,setFormData] = useState({
        name:"",
        email:"",
        password:""
    });

    const { loginUser } = useAppContext();

    const handleInput = (e:React.ChangeEvent<HTMLInputElement>) => {
        const {name,value} = e.target;
        setFormData({...formData,[name]:value});
    };

    const handleForm = async (e:React.FormEvent) => {
        e.preventDefault();
       await loginUser(formData);
    };


  return (
    <div>
        <div className='grid place-items-center mt-30'>
            <form onSubmit={handleForm} className="p-6 rounded-md flex flex-col gap-5 text-sm font-semibold w-[350px] md:w-[400px] shadow-md">
                <h1 className={`text-3xl text-center uppercase ${bai_Jamjuree.className} text-green-800 tracking-widest`}>login</h1>
                <div className='flex flex-col gap-2'>
                    <label htmlFor="email" className='text-green-900'>Email</label>
                    <input onChange={handleInput} name='email' value={formData.email} id='email'  type="email" placeholder='Email' className='outline-none border-b p-2'/>
                </div>
                <div className='flex flex-col gap-2'>
                    <label htmlFor="Password" className='text-green-900'>Password</label>
                    <input onChange={handleInput} name='password' value={formData.password} id='password'  type="password" placeholder='Password' className='outline-none border-b p-2'/>
                </div>
                <button type='submit' className='uppercase text-center p-3 px-6 rounded-md text-sm bg-green-800 text-white '>login</button>
                <p className='text-gray-600 capitalize text-xs'>Don&apos;t have an acount? <span className='text-green-800'><Link href={'/auth/register'}>Register</Link></span></p>
            </form>
        </div>
    </div>
  )
}

export default Login