"use client"
import Image from 'next/image';
import { Zeyada } from 'next/font/google';
import MenuIcon from '@/assets/icons/menuIcon.svg'
import SearchIcon from '@/assets/icons/SearchIcon';
import UserIcon from '@/assets/icons/user-circle.svg';
import CartIcon from '@/assets/icons/CartIcon';
import { useRef } from 'react';
import Menu from './Menu';
import UserNavbar from './UserNavbar';
import { useSession } from 'next-auth/react';

const zeyada = Zeyada({subsets: ['latin'], weight: '400'})

export default function Navbar() {
  const navbar = useRef();

  const {data: session} = useSession();

  function handleMenuClick() {
    navbar.current.nextElementSibling.classList.toggle("active");
  }

  function handleUserClick() {
    navbar.current.nextElementSibling.nextElementSibling.classList.toggle("active");
  }

  return (
    <header className='shadow-lg'>
      <nav className=' flex justify-between items-center mx-4' ref={navbar}>
        <div className="flex justify-between items-center gap-5">
          <Image className='cursor-pointer' src={MenuIcon} alt='Menu Navbar Icon'
          onClick={handleMenuClick}/>
          <a href="/" className={`${zeyada.className} text-3xl pt-3`}>Zeno Nutrition</a>
        </div>
        <ul className="flex justify-between items-center gap-4">
          <li><SearchIcon /></li>
          <li> {/* Este li es el icono del usuario */}
              {
                !session ? 
                <Image className='cursor-pointer' src={UserIcon} 
                onClick={handleUserClick}
                alt='User Navbar Icon'/>
                :
                <Image className='cursor-pointer' src={session.user.image ? 
                  session.user.image : UserIcon}
                width={24} height={24}
                onClick={handleUserClick}
                alt='User Navbar Icon' />
              }
          </li>
          <li><CartIcon /></li>
        </ul>
      </nav>
      <Menu />
      <UserNavbar />
    </header>
  )
}