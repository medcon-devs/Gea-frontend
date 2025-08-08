'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

const Header = () => {
  const [token, setToken] = useState<string | null>(null);
  const pathname = usePathname();
  const router = useRouter();

  const navItems = [
    { label: 'home', href: '/hcp/home/', icon: '/images/header/home-icon.svg', activeIcon: '/images/header/home-icon-active.svg' },
    { label: 'Podcast', href: '/hcp/podcast/', icon: '/images/header/reel-icon.svg', activeIcon: '/images/header/reel-icon-active.svg' },
    { label: 'notification', href: '/hcp/courses/', icon: '/images/header/bell-icon.svg', activeIcon: '/images/header/bell-icon-active.svg' },
  ];

  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isDesktopDropdownOpen, setIsDesktopDropdownOpen] = useState(false);
  const desktopDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const savedToken = localStorage.getItem('token');
    setToken(savedToken);
  }, []);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        desktopDropdownRef.current &&
        !desktopDropdownRef.current.contains(event.target as Node)
      ) {
        setIsDesktopDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    setIsMobileOpen(false);
    setIsDesktopDropdownOpen(false);
  }, [pathname]);

  const handleNavClick = (href: string) => {
    if (token) {
      router.push(href);
    } else {
      router.push('/hcp/login');
    }
  };

  const handleLogout = () => {
    console.log('Logging out...');
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    router.push('/hcp/login');
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="w-full px-4 sm:px-8 lg:px-15">
        <div className="flex  items-center ">
          <Link href="/hcp/home">
            <img src="/images/logo.png" alt="HCP Logo" className="h-21 w-auto" />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center justify-between w-full ml-20">
            {/* Left Section - Navigation Icons (including profile) */}
            <div className="flex items-center space-x-32">
              {navItems.map((item) => {

                return (
                  <button
                    key={item.href}
                    onClick={() => handleNavClick(item.href)}
                    className={`flex flex-col items-center justify-center p-2 rounded-md transition-colors duration-200 cursor-pointer
          ${pathname === item.href ? 'bg-blue-100 text-blue-600' : 'text-gray-500'}
          hover:bg-blue-50`}
                  >
                    <img
                      src={pathname === item.href ? item.activeIcon : item.icon}
                      alt={item.label}
                      className={`w-6 h-6 ${pathname === item.href ? 'filter-blue' : ''}`}
                    />
                  </button>
                );
              })}

              {/* Profile Icon with dropdown (if logged in) */}
              <div className="relative" ref={desktopDropdownRef}>
                <button
                  onClick={() => {
                    if (token) {
                      setIsDesktopDropdownOpen(!isDesktopDropdownOpen);
                    } else {
                      router.push('/hcp/login');
                    }
                  }}
                  className={`flex flex-col items-center justify-center p-2 rounded-md transition-colors duration-200 cursor-pointer 
          ${pathname === '/hcp/account' ? 'bg-blue-100 text-blue-600' : 'text-gray-500'} 
          hover:bg-blue-50`}
                >
                  <img
                    src={pathname === '/hcp/account/' ? "/images/header/profile-icon-active.svg" : "/images/header/profile-icon.svg"}
                    alt="Profile"
                    className={`w-6 h-6 ${pathname === '/hcp/account' ? 'filter-blue' : ''}`}
                  />
                </button>

                {token && isDesktopDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-40 bg-white border rounded-md shadow-md z-50">
                    <Link
                      href="/hcp/account"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      My Profile
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Right Section - Auth Buttons */}
            {!token && (
              <div className="flex items-center space-x-3">
                <Link href="/hcp/signup">
                  <button
                    className="bg-[#01778B] text-white text-xs sm:text-sm px-4 py-2 rounded-3xl border-2 border-blue-800 hover:bg-blue-700 transition whitespace-nowrap cursor-pointer"
                    style={{ fontFamily: 'Arial, sans-serif' }}
                  >
                    Register
                  </button>
                </Link>
                <Link href="/hcp/login">
                  <button
                    className="bg-[#E0E6ED] text-[#263A81] text-xs sm:text-sm px-4 py-2 rounded-3xl border-2 border-[#E0E6ED] hover:bg-blue-700 transition whitespace-nowrap cursor-pointer"
                    style={{ fontFamily: 'Arial, sans-serif' }}
                  >
                    Login
                  </button>
                </Link>
              </div>
            )}
          </div>



          {/* Mobile Hamburger */}
          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="md:hidden text-gray-700 focus:outline-none z-50"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={
                  isMobileOpen
                    ? 'M6 18L18 6M6 6l12 12'
                    : 'M4 6h16M4 12h16M4 18h16'
                }
              />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileOpen && (
          <div className="md:hidden absolute w-full left-0 bg-white shadow-lg z-40 px-4 pb-4 pt-2 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => {
                  if (!token) {
                    router.push('/hcp/login');
                  } else {
                    router.push(item.href);
                  }
                  setIsMobileOpen(false);
                }}
                className={`block w-full text-left px-3 py-2 rounded-md transition ${pathname === item.href
                  ? 'bg-blue-100 text-blue-700 font-medium'
                  : 'hover:bg-gray-100 text-gray-700'
                  }`}
              >
                {item.label}
              </button>
            ))}
            {token ? (
              <>
                <Link
                  href="/hcp/account"
                  onClick={() => setIsMobileOpen(false)}
                  className="block px-3 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  My Profile
                </Link>
                <button
                  onClick={() => {
                    handleLogout();
                    setIsMobileOpen(false);
                  }}
                  className="block w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <Link
                href="/hcp/login"
                onClick={() => setIsMobileOpen(false)}
                className="block px-3 py-2 text-sm text-gray-700 hover:bg-gray-100"
              >
                Login
              </Link>
            )}
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
