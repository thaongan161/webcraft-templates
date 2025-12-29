"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import clsx from "clsx";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // đổi nền khi scroll
      setScrolled(currentScrollY > 20);

      // xác định hướng scroll
      if (currentScrollY > lastScrollY && currentScrollY > 80) {
        setHidden(true); // scroll xuống → ẩn
      } else {
        setHidden(false); // scroll lên → hiện
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <header
      className={clsx(
        "fixed top-0 w-full z-50 transition-all duration-300",
        hidden ? "-translate-y-full" : "translate-y-0",
        scrolled
          ? "bg-black/80 backdrop-blur border-b border-white/10"
          : "bg-transparent"
      )}
    >
      <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="text-lg font-semibold tracking-wide text-white">
          WebCraft
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-10 text-sm text-gray-300">
          <NavItem href="/" label="Home" />
          <NavItem href="/templates" label="Templates" />
          <NavItem href="/custom" label="Custom" />
          <NavItem href="/pricing" label="Pricing" />
          <NavItem href="/portfolio" label="Portfolio" />
        </ul>

        {/* CTA */}
        <Link
          href="/contact"
          className="hidden md:inline-flex items-center justify-center
                     bg-white text-black px-5 py-2 rounded-lg text-sm font-medium
                     hover:bg-gray-200 transition"
        >
          Contact
        </Link>

        {/* Mobile Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-white"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className={clsx(
          "md:hidden overflow-hidden transition-all duration-300",
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <ul className="px-6 py-6 bg-black border-t border-white/10 flex flex-col gap-5 text-gray-300">
          <MobileItem href="/" label="Home" onClick={() => setOpen(false)} />
          <MobileItem href="/templates" label="Templates" onClick={() => setOpen(false)} />
          <MobileItem href="/custom" label="Custom" onClick={() => setOpen(false)} />
          <MobileItem href="/pricing" label="Pricing" onClick={() => setOpen(false)} />
          <MobileItem href="/portfolio" label="Portfolio" onClick={() => setOpen(false)} />

          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="mt-4 inline-flex justify-center bg-white text-black
                       px-5 py-2 rounded-lg text-sm font-medium"
          >
            Contact
          </Link>
        </ul>
      </div>
    </header>
  );
}

/* -------- UI PARTS -------- */

function NavItem({ href, label }: { href: string; label: string }) {
  return (
    <li>
      <Link
        href={href}
        className="relative hover:text-white transition
                   after:absolute after:left-0 after:-bottom-1
                   after:h-[1px] after:w-0 after:bg-white
                   hover:after:w-full after:transition-all"
      >
        {label}
      </Link>
    </li>
  );
}

function MobileItem({
  href,
  label,
  onClick,
}: {
  href: string;
  label: string;
  onClick: () => void;
}) {
  return (
    <li>
      <Link href={href} onClick={onClick} className="block text-lg">
        {label}
      </Link>
    </li>
  );
}
