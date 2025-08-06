'use client';


import { useState, useEffect } from "react";
import { useRouter } from 'next/navigation';
import Layout from "@/components/Layout";
import Breadcrumb from "@/components/Breadcrumb";
import Link from 'next/link';
import ProtectedLinkButton from '@/components/ProtectedLinkButton';
import { Search, SlidersHorizontal } from 'lucide-react';



export default function HomePage() {

  const [token, setToken] = useState<string | null>(null);
  const router = useRouter();

  const latestcardData = [
    {
      id: 1,
      image: '/images/home/latestcard/card-thumbnail-1.jpg',
      duration: '15 minutes',
      title: 'Global and country-level frequencies of hypertriglyceridemia',
      category: 'Cardiology',
      icon: (
        <img
          src="/images/home/latestcard/podcast.svg"
          alt="Heart Icon"
          className="w-4 h-4"
        />
      )
    },
    {
      id: 2,
      image: '/images/home/latestcard/card-thumbnail-2.jpg',
      duration: '15 minutes',
      title: 'Topline Results of the CONFIDENCE Trial',
      category: 'Course',
      icon: (
        <img
          src="/images/home/latestcard/podcast.svg"
          alt="Heart Icon"
          className="w-5 h-5"
        />
      )
    },
    {
      id: 3,
      image: '/images/home/latestcard/card-thumbnail-3.jpg',
      duration: '15 minutes',
      title: 'APOC3 Inhibition: New Frontiers Managing Patients with FCS & SHTG',
      category: 'Podcast',
      icon: (
        <img
          src="/images/home/latestcard/podcast.svg"
          alt="Heart Icon"
          className="w-4 h-4"
        />
      )
    },
    {
      id: 4,
      image: '/images/home/latestcard/card-thumbnail-1.jpg',
      duration: '15 minutes',
      title: 'Topline Results of the CONFIDENCE Trial',
      category: 'Course',
      icon: (
        <img
          src="/images/home/latestcard/podcast.svg"
          alt="Heart Icon"
          className="w-5 h-5"
        />
      )
    },
    {
      id: 5,
      image: '/images/home/latestcard/card-thumbnail-1.jpg',
      duration: '15 minutes',
      title: 'Global and country-level frequencies of hypertriglyceridemia',
      category: 'Cardiology',
      icon: (
        <img
          src="/images/home/latestcard/podcast.svg"
          alt="Heart Icon"
          className="w-4 h-4"
        />
      )
    },
    {
      id: 6,
      image: '/images/home/latestcard/card-thumbnail-2.jpg',
      duration: '15 minutes',
      title: 'Topline Results of the CONFIDENCE Trial',
      category: 'Course',
      icon: (
        <img
          src="/images/home/latestcard/podcast.svg"
          alt="Heart Icon"
          className="w-5 h-5"
        />
      )
    },
    {
      id: 7,
      image: '/images/home/latestcard/card-thumbnail-3.jpg',
      duration: '15 minutes',
      title: 'APOC3 Inhibition: New Frontiers Managing Patients with FCS & SHTG',
      category: 'Podcast',
      icon: (
        <img
          src="/images/home/latestcard/podcast.svg"
          alt="Heart Icon"
          className="w-4 h-4"
        />
      )
    },
    {
      id: 8,
      image: '/images/home/latestcard/card-thumbnail-1.jpg',
      duration: '15 minutes',
      title: 'Topline Results of the CONFIDENCE Trial',
      category: 'Course',
      icon: (
        <img
          src="/images/home/latestcard/podcast.svg"
          alt="Heart Icon"
          className="w-5 h-5"
        />
      )
    },
    {
      id: 9,
      image: '/images/home/latestcard/card-thumbnail-1.jpg',
      duration: '15 minutes',
      title: 'Global and country-level frequencies of hypertriglyceridemia',
      category: 'Cardiology',
      icon: (
        <img
          src="/images/home/latestcard/podcast.svg"
          alt="Heart Icon"
          className="w-4 h-4"
        />
      )
    },
    {
      id: 10,
      image: '/images/home/latestcard/card-thumbnail-2.jpg',
      duration: '15 minutes',
      title: 'Topline Results of the CONFIDENCE Trial',
      category: 'Course',
      icon: (
        <img
          src="/images/home/latestcard/podcast.svg"
          alt="Heart Icon"
          className="w-5 h-5"
        />
      )
    },
    
    // Add more objects as needed
  ];

  const itemsPerPage = 32; // 4 per row × 2 rows
const totalPages = Math.ceil(latestcardData.length / itemsPerPage);

const [currentPage, setCurrentPage] = useState(1);

const paginatedData = latestcardData.slice(
  (currentPage - 1) * itemsPerPage,
  currentPage * itemsPerPage
);

  useEffect(() => {
    const savedToken = localStorage.getItem('token');
    console.log("Header token:", savedToken);
    setToken(savedToken);
  }, []);

  useEffect(() => {
    // This pushes the current page state into history
    // window.history.pushState(null, '', window.location.href);

    // const handlePopState = (event: PopStateEvent) => {
    //   // Optional: Add your own auth check here if needed
    //   // If user is logged in, block going back
    //   router.replace('/hcp/home');
    // };

    // window.addEventListener('popstate', handlePopState);

    // return () => {
    //   window.removeEventListener('popstate', handlePopState);
    // };
  }, []);

  const handleCardClick = (index: number) => {
    if (token) {
      router.push(`/details/${index}`);
    } else {
      router.push('/hcp/login');
    }
  };

  return (
    <Layout>
      <div>

        {/* Intro section with breadcrumb */}
        <div className="w-full px-4 sm:px-8 lg:px-54 bg-[#263A81]">

          {/* Top right breadcrumb */}
          <div className="w-full flex  ">
            <Breadcrumb  textColor="text-white"/>
          </div>

          {/* Main content: title + input + image */}
          <div className="w-full flex flex-col sm:flex-row items-start justify-between">

            {/* Left Side */}
            <div className="max-w-md mt-10 mb-10">
              <h1
                className="text-4xl font-bold mb-4 text-white"
                style={{ fontFamily: 'Arial, sans-serif' }}
              >
                Expert Talks On-the-Go
              </h1>

              <div className="relative mt-10 w-full sm:w-96">
                <input
                  type="text"
                  placeholder="Search by keywords..."
                  className="w-full py-2 pl-4 pr-12 rounded-full border border-white bg-white text-sm focus:outline-none"
                  style={{ fontFamily: 'Arial, sans-serif' }}
                />
                <button
                  className="absolute right-10 top-2 bottom-2 bg-[#1D99D7] hover:bg-[#1e2e66] text-white rounded-full w-6 h-6 flex items-center justify-center"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                </button>
                <button
                  className="absolute right-2 top-2 bottom-2 bg-[#263A81] hover:bg-[#1e2e66] text-white rounded-full w-6 h-6 flex items-center justify-center"
                >
                  <Search className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Right Side */}
            <div className="text-white  mb-10">
              <img
                src="/images/podcast/intro-img.png"
                alt="Hero"
                className="w-full max-w-[300px] sm:max-w-sm mx-auto"
              />
            </div>
          </div>
        </div>


        <div
          className="w-full h-[10px] flex items-start justify-between  flex flex-col sm:flex-row w-full px-4 sm:px-8 lg:px-54 bg-[#263A81]"
        >
        </div>

        {/* What's Latest Section */}

        <div
          className="w-full flex items-start justify-between  flex flex-col sm:flex-row w-full px-4 sm:px-8 lg:px-54 bg-[#FFFFFF]"
        >
          {/* Left Side */}
          <div className="max-w-md mt-10 mb-3">
            <h1 className="text-2xl font-bold mb-4 text-[#163D5C]"
              style={{ fontFamily: 'Arial, sans-serif' }}>
              Podcast:</h1>
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-4 text-white mt-10 mb-3 pl-10">
            {/* <button
              className="w-full sm:w-fit bg-[#E0E6ED] text-black  text-xs sm:text-sm px-4 py-2 rounded-xl border-2 border-[#E0E6ED] hover:bg-blue-700 transition whitespace-nowrap cursor-pointer"
              style={{ fontFamily: 'Arial, sans-serif' }}
            >

              Pocast
            </button> */}
            <ProtectedLinkButton label="ALL" href="/hcp/podcast" />
            <ProtectedLinkButton label="CVD" href="/hcp/podcast" />
            <ProtectedLinkButton label="Diabetes" href="/hcp/podcast" />
            <ProtectedLinkButton label="Obesity" href="/hcp/courses" />
          </div>

        </div>
        <div className="px-4 sm:px-8 lg:px-54">
          <hr className="border-t border-black my-6" />
        </div>

        <div className="w-full px-4 sm:px-8 lg:px-54 bg-white py-6">
    {/* Card Grid */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {paginatedData.map((card) => (
        <div
          key={card.id}
          className="relative bg-white border border-[#E0E6ED] rounded-2xl shadow-md cursor-pointer"
          onClick={() => handleCardClick(card.id)}
        >
          <div className="flex items-center ">
            <img
              src={card.image}
              alt="Thumbnail"
              className="rounded-lg object-cover w-full h-32"
            />
          </div>

          <span className="text-sm text-gray-600 font-semibold ml-4">
            {card.duration}
          </span>

          <div className="mb-10 ml-4">
            <h3 className="text-base font-bold text-gray-800">
              {card.title}
            </h3>
          </div>

          <div className="absolute bottom-4 left-4 flex items-center space-x-2">
            {card.icon}
            <span className="text-sm text-[#00A6A6] font-medium hover:underline">
              {card.category}
            </span>
          </div>
        </div>
      ))}
    </div>

    {/* Pagination */}
    <div className="flex justify-center items-center mt-10 space-x-2 text-sm">
      <button
        onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
        className="px-3 py-1 rounded hover:bg-gray-200"
        disabled={currentPage === 1}
      >
       &lt; Prev
      </button>

      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
        <button
          key={page}
          onClick={() => setCurrentPage(page)}
          className={`px-3 py-1 rounded ${
            page === currentPage ? 'bg-[#263A81] text-white' : 'hover:bg-gray-200'
          }`}
        >
          {page}
        </button>
      ))}

      <button
        onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
        className="px-3 py-1 rounded hover:bg-gray-200"
        disabled={currentPage === totalPages}
      >
        Next &gt;
      </button>
    </div>
  </div>



      </div>
    </Layout>
  );
}
