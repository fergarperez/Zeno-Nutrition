"use client"
import Image from 'next/image';
import { Zeyada } from 'next/font/google';
import MenuIcon from '@/assets/icons/menuIcon.svg'
import SearchIcon from '@/assets/icons/SearchIcon';
import UserIcon from '@/assets/icons/UserIcon';
import CartIcon from '@/assets/icons/CartIcon';
import { useRef } from 'react';
import Menu from './Menu';

const zeyada = Zeyada({subsets: ['latin'], weight: '400'})

export default function Navbar() {
  const menu = useRef();

  function handleMenuClick() {
    menu.current.parentElement.parentElement.nextElementSibling.classList.toggle("active")
  }

  return (
    <header className='shadow-lg'>
      <nav className='flex justify-between items-center mx-4 mt-3'>
        <div className="flex justify-between items-center gap-5">
          <Image className='cursor-pointer' ref={menu} src={MenuIcon} alt='Desc' onClick={handleMenuClick}/>
          <a href="/" className={`${zeyada.className} text-3xl pt-3`}>Zeno Nutrition</a>
        </div>
        <ul className="flex justify-between items-center gap-4">
          <li><SearchIcon /></li>
          <li><UserIcon /></li>
          <li><CartIcon /></li>
        </ul>
      </nav>
      <Menu />
    </header>
  )
}