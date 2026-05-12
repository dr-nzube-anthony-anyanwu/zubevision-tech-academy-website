"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/lib/data";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="site-header">
      <nav className="container nav-bar">
        <Link href="/" className="brand-logo" aria-label="ZubeVision home" onClick={closeMenu}>
          <Image
            src="/zubevision-logo.jpeg"
            alt="ZubeVision Tech Academy logo"
            fill
            sizes="238px"
            className="brand-logo-img"
            priority
          />
        </Link>

        <div className={`nav-links ${isOpen ? "is-open" : ""}`} aria-label="Main navigation">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="nav-link" onClick={closeMenu}>
              {link.label}
            </Link>
          ))}
        </div>

        <Link href="/contact" className="nav-cta" onClick={closeMenu}>
          Apply Now
        </Link>

        <button
          type="button"
          className="nav-toggle"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((value) => !value)}
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>
    </header>
  );
}
