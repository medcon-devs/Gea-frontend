'use client';

import { useState, useRef, useEffect } from "react";
import Link from 'next/link';
import { usePathname } from "next/navigation";
import {
  FaSearch,
  FaFacebookF,
  FaInstagram,
  FaTiktok,
  FaLinkedinIn,
} from "react-icons/fa";
import NavbarSearch from "./NavbarSearch";


const TopBar = () => {
  const pathname = usePathname(); const navItems = [
    { label: "Search", href: "", icon: <FaSearch /> },
  ];
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="bg-[#263A81] shadow-md sticky top-0 z-50">
      <div className="w-full px-4 sm:px-8 lg:px-54">
        <div className="flex flex-wrap items-center justify-between gap-4 py-2">

          {/* Left: Contact Info */}
          <div className="flex flex-wrap items-center text-white text-sm gap-2">
            <span>+971 77777</span>
            <span>|</span>
            <a href="mailto:info@gea-cme.com" className="hover:underline">
              info@gea-cme.com
            </a>
          </div>

          {/* Right: Nav Links + Social Icons */}
          <div className="flex flex-wrap items-center justify-end gap-2 text-white text-sm">
            {/* Navigation Tabs */}
            <div className="flex flex-wrap gap-2">
              {/* {navItems.map((item, idx) => (
                <Link
                  key={item.href + idx}
                  href={item.href}
                  className={`flex items-center gap-1 px-2 py-1 rounded-md text-sm transition ${pathname === item.href
                      ? "bg-white bg-opacity-20 text-white font-medium"
                      : "hover:bg-white hover:bg-opacity-10"
                    }`}
                >
                  
                  <span>{item.label}</span>
                  {item.icon && <span className="text-base">{item.icon}</span>}
                </Link>
              ))} */}
              <NavbarSearch></NavbarSearch>
            </div>

            {/* Social Icons */}
            <div className="flex items-center space-x-2 ml-2">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                <FaFacebookF className="hover:text-blue-400 transition" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                <FaInstagram className="hover:text-pink-400 transition" />
              </a>
              <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer">
                <FaTiktok className="hover:text-gray-300 transition" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                <FaLinkedinIn className="hover:text-blue-300 transition" />
              </a>
            </div>
          </div>

        </div>
      </div>
    </header>

  );
};

export default TopBar;