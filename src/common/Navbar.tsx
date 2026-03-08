"use client"
import { useAppContext } from '@/context/context'
import { ShoppingBag, Heart, User, LogOut } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

const Navbar = () => {

    const { user, logout } = useAppContext();

  return (
    <div>
        <div>
            <nav className='fixed left-0 right-0 top-0 z-50 p-4 bg-green-800 text-white flex justify-between'>
                <div>
                    <h1 className='uppercase'>Lacoste</h1>
                </div>
                <div>
                    <ul className='flex items-center gap-5'>
                        <li><Link href={'/cart'}><ShoppingBag size={20}/></Link></li>
                        <li><Link href={'/wishlist'}><Heart size={20}/></Link></li>
                        {
                            user ? 
                            <li onClick={()=>logout()}><LogOut size={20}/></li>: 
                            <li><Link href={'/auth/login'}><User size={20}/></Link></li>
                        }
                    </ul>
                </div>
            </nav>
        </div>
    </div>
  )
}

export default Navbar