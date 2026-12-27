"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiMenu, FiX, FiArrowUpRight } from "react-icons/fi";
import DemoModal from "@/components/DemoModal";

const navigation = [
  { href: "/software-gestionale-asd", label: "Software ASD" },
  { href: "/gestionale-societa-sportiva", label: "Società sportive" },
  { href: "/software-contabilita-asd", label: "Contabilità ASD" },
  { href: "/help", label: "Help Center" },
  { href: "/prezzi", label: "Prezzi" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);
  const [demoOpen, setDemoOpen] = React.useState(false);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const openDemo = () => {
    setOpen(false);
    setDemoOpen(true);
  };

  return (
    <>
      <header className="relative z-40 border-b border-slate-200 bg-white lg:sticky lg:top-0">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-5 px-5 lg:px-8">

          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="flex shrink-0 items-center gap-3"
          >
            <img
              src="/logo-132.webp"
              alt="MaconClub"
              width={44}
              height={44}
              className="h-11 w-11 object-contain"
            />
            <span className="text-xl font-extrabold tracking-tight text-slate-900">
              Macon<span className="text-blue-600">Club</span>
            </span>
          </Link>

          <nav
            aria-label="Navigazione principale"
            className="hidden items-center gap-5 lg:flex xl:gap-7"
          >
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`whitespace-nowrap text-sm font-medium transition-colors hover:text-blue-600 ${
                  isActive(item.href)
                    ? "text-blue-600"
                    : "text-slate-600"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            onClick={openDemo}
            className="hidden shrink-0 items-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 lg:inline-flex"
          >
            Richiedi demo
            <FiArrowUpRight size={17} />
          </button>

          <button
            type="button"
            aria-label={open ? "Chiudi menu" : "Apri menu"}
            aria-expanded={open}
            aria-controls="maconclub-mobile-menu"
            onClick={() => setOpen(!open)}
            className="fixed right-4 top-4 z-40 flex h-12 w-12 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-900 shadow-md transition hover:bg-slate-50 lg:hidden"
          >
            {open ? <FiX size={25} /> : <FiMenu size={25} />}
          </button>

        </div>

        {open && (
          <>
            <button
              type="button"
              aria-label="Chiudi navigazione"
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-30 bg-slate-900/35 lg:hidden"
            />

            <nav
              id="maconclub-mobile-menu"
              aria-label="Navigazione mobile"
              className="mc-mobile-menu fixed left-4 right-4 top-20 z-40 max-h-[calc(100dvh-100px)] overflow-y-auto rounded-2xl border border-slate-200 bg-white p-3 shadow-2xl lg:hidden"
            >
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`flex items-center justify-between rounded-xl px-4 py-4 font-medium transition ${
                    isActive(item.href)
                      ? "bg-blue-50 text-blue-700"
                      : "text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {item.label}
                  <FiArrowUpRight size={15} />
                </Link>
              ))}

              <button
                type="button"
                onClick={openDemo}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-4 font-semibold text-white hover:bg-blue-700"
              >
                Richiedi una demo gratuita
                <FiArrowUpRight size={18} />
              </button>
            </nav>
          </>
        )}

      </header>

      <DemoModal
        open={demoOpen}
        onClose={() => setDemoOpen(false)}
      />
    </>
  );
}