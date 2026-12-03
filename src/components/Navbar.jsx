"use client"
import Image from 'next/image';
import { Zeyada } from 'next/font/google';
import MenuIcon from '@/assets/icons/menuIcon.svg'
import SearchIcon from '@/assets/icons/SearchIcon';
import UserIcon from '@/assets/icons/user-circle.svg';
import CartIcon from '@/assets/icons/cart-icon.svg';
import { useEffect, useRef, useState } from 'react';
import Menu from './Menu';
import UserNavbar from './UserNavbar';
import { useSession } from 'next-auth/react';
import Cart from './Cart';
import { useCart } from '@/hooks/useCart';
import AddToCart from './AddToCart';
import { useConfirm } from '@/hooks/useConfirm';
import ThemeToggle from './ToogleTheme';
import SearchBar from './SearchBar';

const zeyada = Zeyada({subsets: ['latin'], weight: '400'})

export default function Navbar() {
  const navbar = useRef();
  const { cart } = useCart();
  const { isVisible } = useConfirm();
  const totalProducts = cart.reduce((sum, prod) => sum + prod.cantidad, 0);

  const {data: session} = useSession();

  function handleMenuClick() {
    navbar.current.nextElementSibling.classList.toggle("active");
  }

  function handleUserClick() {
    navbar.current.nextElementSibling.nextElementSibling.classList.toggle("active");
  }

  function handleCartClick() {
    navbar.current.nextElementSibling.nextElementSibling
    .nextElementSibling.classList.toggle("active");
  }

  return (
    <header className='shadow-sm border-b border-neutral-200 sticky top-0 z-50 bg-white/90 backdrop-blur'>
      <nav className='flex justify-between items-center mx-4 py-1' ref={navbar}>
        <div className="flex justify-between items-center gap-5">
          <Image className='cursor-pointer' src={MenuIcon} alt='Menu Navbar Icon'
          onClick={handleMenuClick}/>
          <a href="/" className={`${zeyada.className} text-3xl pt-3 text-black`}>Zeno Nutrition</a>
        </div>
        <ul className="flex justify-between items-center gap-3">
          <li onClick={() => {
            document.getElementById('my_modal_3').showModal()
          }}>
            <SearchIcon />
            <SearchBar />
          </li>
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
          <li className='relative'>
            <Image src={CartIcon} alt='Cart Navbar Icon' width={24} height={24}
            onClick={handleCartClick}
            className='cursor-pointer'/>
            {totalProducts > 0 && (
              <span className='absolute -top-2 -right-3 z-10 min-w-5 h-5 px-1 rounded-full
              bg-blue-600 text-white text-xs font-semibold flex items-center justify-center'>
                {totalProducts}
              </span>
            )}
          </li>
        </ul>
      </nav>
      <Menu />
      <UserNavbar />
      <Cart />
      {
        isVisible && <AddToCart />
      }
    </header>
  )
}