'use client';

import {
    FaFacebookF,
    FaInstagram,
    FaTiktok,
    FaLinkedinIn,
} from "react-icons/fa";
import { useRouter } from 'next/navigation';


const Footer = () => {
  const router = useRouter();

  const handleRedirect = (path: string) => {
    const token = localStorage.getItem('token');
    if (token) {
      router.push(path);
    } else {
      router.push('/hcp/login');
    }
  };


    return (
        <footer className="bg-[#163D5C] text-white w-full px-4 sm:px-8 lg:px-54 py-8">
  <div className="flex flex-col md:flex-row items-start justify-start gap-8 ">
    {/* Logo + Contact */}
    <div className="flex flex-col gap-4 w-full md:max-w-xs md:flex-shrink-0 md:mr-20">
      <img src="/images/footer-logo.png" alt="GEA Logo" className="h-15 w-40" />
      <div>
        <p className="text-[#149CD4] font-semibold">Contact number:</p>
        <p>ipsum dolor sit amet, consetetur sadipscing</p>
      </div>
      <div>
        <p className="text-[#149CD4] font-semibold">Email address:</p>
        <p>ipsum dolor sit amet, consetetur sadipscing</p>
      </div>
      <div>
        <p className="text-[#149CD4] font-semibold">Address:</p>
        <p>ipsum dolor sit amet, consetetur sadipscing</p>
      </div>
    </div>

    {/* Divider */}
    <div className="hidden md:block w-px bg-gray-300 self-stretch"></div>

    <div className="flex flex-wrap justify-between">
    {/* Quick Links */}
    <div className="flex flex-col gap-4 w-full md:max-w-xs md:flex-shrink-0 md:ml-20 mt-6 md:mt-0 lg:mt-8">
      <p className="text-[#149CD4] font-semibold">QUICK LINKS:</p>
       <button onClick={() => handleRedirect('/hcp/podcast')} className="text-left hover:underline cursor-pointer">
        Podcast
      </button>
      <button onClick={() => handleRedirect('/hcp/courses')} className="text-left hover:underline cursor-pointer">
        Courses
      </button>
      <button onClick={() => handleRedirect('/hcp/news')} className="text-left hover:underline cursor-pointer">
        News
      </button>
      <button onClick={() => handleRedirect('/hcp/events')} className="text-left hover:underline cursor-pointer">
        Events
      </button>
      <button onClick={() => handleRedirect('/hcp/spotlights')} className="text-left hover:underline cursor-pointer">
        Spotlight
      </button>
    </div>

    {/* Newsletter Form */}
    <div className="w-full md:w-full lg:w-1/3 mt-6 md:mt-0 md:ml-20 lg:mt-8">
  <p className="text-[#149CD4] font-semibold mb-2 text-sm md:text-base lg:whitespace-nowrap">Join our newsletter to stay updated!</p>
  <input
    type="text"
    placeholder="Full name"
    className="px-4 py-2 bg-white text-black rounded w-full mb-3"
  />
  <input
    type="email"
    placeholder="Email address"
    className="px-4 py-2 bg-white text-black rounded w-full mb-3"
  />
  <button className="bg-[#02778B] text-white px-4 py-2 text-sm hover:opacity-90 w-full sm:w-1/2 md:w-1/2 lg:w-1/2 rounded cursor-pointer text-[#FFFFFF]">
    Submit
  </button>

  {/* Social Icons */}
  <div className="mt-8 flex justify-start gap-4 text-white text-lg">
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
</footer>



    );
};

export default Footer;