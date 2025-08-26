"use client";
import { IconMenu2 } from '@tabler/icons-react';
import Image from 'next/image'
import Link from 'next/link';
import React, { useState } from 'react'

const Navbar = () => {
  const links = [
    { name: "Home", href: "#" },
    { name: "About", href: "#" },
    { name: "Services", href: "#" },
    { name: "Contact", href: "#" }
  ];

  const[open, setOpen] = useState(false)
  return (
    <div className="relative">
      <div className="relative flex md:rounded-full justify-between items-center bg-white px-2 py-2 md:mt-4 max-w-4xl mx-auto md:shadow-aceternity">
        <Image
          src="/logo.png"
          alt="logo"
          width={30}
          height={30}
          className="rounded-full"
        />
        <div className="hidden md:flex items-center gap-2 text-sm text-neutral-500 mr-10 ">
          {links.map((link, index) => (
            <Link
              href={link.href}
              key={index}
              className="hover:text-neutral-900">
              {link.name}
            </Link>
          ))}
        </div>
        <button onClick={() => setOpen(!open)} className="md:hidden">
          <IconMenu2 />
        </button>
        {open && (
          <div className="absolute inset-x-0 top-20 bg-white rounded-md max-w-[95%] shadow-aceternity">
            <div className="flex md:hidden flex-col mx-auto items-start gap-4 text-sm text-neutral-500 p-4 ">
              {links.map((link, index) => (
                <Link
                  href={link.href}
                  key={index}
                  className="hover:text-neutral-900">
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Navbar
