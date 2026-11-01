"use client";

import React from "react";
import Link from "next/link";

export default function Navbar() {
  const [open, setOpen] = React.useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <img src="/logo.png" alt="MaconClub" className="w-10 h-10" />
          <span className="font-bold text-xl text-gray-900">
            MaconClub
          </span>
        </Link>

        
        
{/* Desktop Menu */}
<nav className="hidden md:flex items-center gap-8 font-medium text-gray-700">

  <Link
    href="/software-gestionale-asd"
    className="hover:text-blue-600"
  >
    Software ASD
  </Link>

  <Link
    href="/gestionale-societa-sportiva"
    className="hover:text-blue-600"
  >
    Società Sportive
  </Link>

  <Link
    href="/software-contabilita-asd"
    className="hover:text-blue-600"
  >
    Contabilità ASD
  </Link>

  <Link
    href="/help"
    className="hover:text-blue-600"
  >
    Help Center
  </Link>

  <Link
    href="/prezzi"
    className="hover:text-blue-600"
  >
    Prezzi
  </Link>

</nav>


        {/* Hamburger Button */}
        <button
          className="md:hidden text-gray-800"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      
{/* Mobile Menu */}
{open && (
  <div className="md:hidden bg-white border-t">
    <div className="flex flex-col px-6 py-4 gap-4 font-medium text-gray-700">

      <Link
        href="/software-gestionale-asd"
        onClick={() => setOpen(false)}
      >
        Software ASD
      </Link>

      <Link
        href="/gestionale-societa-sportiva"
        onClick={() => setOpen(false)}
      >
        Società Sportive
      </Link>

      <Link
        href="/software-contabilita-asd"
        onClick={() => setOpen(false)}
      >
        Contabilità ASD
      </Link>

      <Link
        href="/help"
        onClick={() => setOpen(false)}
      >
        Help Center
      </Link>

      <Link
        href="/prezzi"
        onClick={() => setOpen(false)}
      >
        Prezzi
      </Link>

    </div>
  </div>
)}

    </header>
  );
}