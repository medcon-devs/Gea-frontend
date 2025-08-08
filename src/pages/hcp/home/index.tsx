'use client';


import { useState, useEffect } from "react";
import { useRouter } from 'next/navigation';
import Layout from "@/components/Layout";
import Link from 'next/link';
import ProtectedLinkButton from '@/components/ProtectedLinkButton';
import { Search } from 'lucide-react';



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
    duration: 'CPD Accredited',
    title: 'Topline Results of the CONFIDENCE Trial',
    category: 'Course',
    icon: (
      <img
      src="/images/home/latestcard/course.svg"
      alt="Heart Icon"
      className="w-5 h-5"
    />
    )
  },
  {
    id: 3,
    image: '/images/home/latestcard/card-thumbnail-3.jpg',
    duration: '48 minutes',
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
    duration: 'CPD Accredited',
    title: 'Topline Results of the CONFIDENCE Trial',
    category: 'Course',
    icon: (
      <img
      src="/images/home/latestcard/course.svg"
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
    duration: 'CPD Accredited',
    title: 'Topline Results of the CONFIDENCE Trial',
    category: 'Course',
    icon: (
      <img
      src="/images/home/latestcard/course.svg"
      alt="Heart Icon"
      className="w-5 h-5"
    />
    )
  },
  {
    id: 7,
    image: '/images/home/latestcard/card-thumbnail-3.jpg',
    duration: '48 minutes',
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
    duration: 'CPD Accredited',
    title: 'Topline Results of the CONFIDENCE Trial',
    category: 'Course',
    icon: (
      <img
      src="/images/home/latestcard/course.svg"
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
    duration: 'CPD Accredited',
    title: 'Topline Results of the CONFIDENCE Trial',
    category: 'Course',
    icon: (
      <img
      src="/images/home/latestcard/course.svg"
      alt="Heart Icon"
      className="w-5 h-5"
    />
    )
  },
  {
    id: 11,
    image: '/images/home/latestcard/card-thumbnail-3.jpg',
    duration: '48 minutes',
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
    id: 12,
    image: '/images/home/latestcard/card-thumbnail-1.jpg',
    duration: 'CPD Accredited',
    title: 'Topline Results of the CONFIDENCE Trial',
    category: 'Course',
    icon: (
      <img
      src="/images/home/latestcard/course.svg"
      alt="Heart Icon"
      className="w-5 h-5"
    />
    )
  },
  // Add more objects as needed
];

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

        {/* into part */}
        <div
          className="w-full flex items-start justify-between  flex flex-col sm:flex-row w-full px-4 sm:px-8 lg:px-54 bg-[#E0E6ED] mt-2"
        >
          {/* Left Side */}
          <div className="max-w-md mt-30 mb-10">
            <h1 className="text-4xl font-bold mb-4 text-[#263A81]"
              style={{ fontFamily: 'Arial, sans-serif' }}>
              Bridging Education<br />
              Into Excellence in Care</h1>
            <p className="text-lg text-[#000000]"
              style={{ fontFamily: 'Arial, sans-serif' }}>
              We believe that continuous learning drives better patient outcomes. GEA is a comprehensive medical education hub that connects healthcare professionals to expert knowledge and interactive learning experiences.</p>
            <div className="relative mt-10 w-full sm:w-96">
              <input
                type="text"
                placeholder="Search by keywords..."
                className="w-full py-2 pl-4 pr-12 rounded-full border border-white bg-white text-sm focus:outline-none"
                style={{ fontFamily: 'Arial, sans-serif' }}
              />
              <button
                className="absolute right-2 top-2 bottom-2 bg-[#263A81] hover:bg-[#1e2e66] text-white rounded-full w-6 h-6 flex items-center justify-center"
              >
                <Search className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Right Side */}
          <div className="text-white mt-30 mb-10">
            <img
              src="/images/home/intro-img.png"
              alt="Hero"
              className="w-full max-w-[300px] sm:max-w-sm mx-auto"
            />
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
              What’s Latest?</h1>
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-4 text-white mt-10 mb-3 pl-10">
            <span
              className="text-[#00A6A6] hover:underline cursor-pointer"
            // onClick={ }
            >
              Show All
            </span>
            {/* <button
              className="w-full sm:w-fit bg-[#E0E6ED] text-black  text-xs sm:text-sm px-4 py-2 rounded-xl border-2 border-[#E0E6ED] hover:bg-blue-700 transition whitespace-nowrap cursor-pointer"
              style={{ fontFamily: 'Arial, sans-serif' }}
            >

              Pocast
            </button> */}
            <ProtectedLinkButton label="Podcast" href="/hcp/podcast" />
            {/* <button
              className="w-full sm:w-fit bg-[#E0E6ED] text-black  text-xs sm:text-sm px-4 py-2 rounded-xl border-2 border-[#E0E6ED] hover:bg-blue-700 transition whitespace-nowrap cursor-pointer"
              style={{ fontFamily: 'Arial, sans-serif' }}
            >

              Courses
            </button> */}
            <ProtectedLinkButton label="Courses" href="/hcp/courses" />
          </div>

        </div>
        <div className="px-4 sm:px-8 lg:px-54">
          <hr className="border-t border-black my-6" />
        </div>

        <div className="w-full px-4 sm:px-8 lg:px-54 bg-white">
          <div className="flex gap-4 overflow-x-auto pb-4">
            {/* Single Card */}
            {latestcardData.map((card, index) => (
  <div
    key={card.id}
    className="relative min-w-[250px] max-w-[250px] bg-white border border-[#E0E6ED] rounded-2xl shadow-md flex-shrink-0"
    onClick={() => handleCardClick(card.id)}
  >
    {/* Image and Subcategory */}
    <div className="flex items-center mb-3">
      <img
        src={card.image}
        alt="Thumbnail"
        className="rounded-lg object-cover mr-3"
      />
    </div>
    <span className="text-sm text-gray-600 font-semibold ml-4">{card.duration}</span>

    {/* Title/Description */}
    <div className="mb-10 ml-4">
      <h3 className="text-base font-bold text-gray-800">
        {card.title}
      </h3>
    </div>

    {/* Icon + Category at bottom left */}
    <div className="absolute bottom-4 left-4 flex items-center space-x-2 cursor-pointer">
      {card.icon}
      <span className="text-sm text-[#00A6A6] font-medium hover:underline">
        {card.category}
      </span>
    </div>
  </div>
))}
          </div>
        </div>

        {/* News Section */}

        <div
          className="w-full flex items-start justify-between  flex flex-col sm:flex-row w-full px-4 sm:px-8 lg:px-54 bg-[#FFFFFF]"
        >
          {/* Left Side */}
          <div className="max-w-md mt-10 mb-3">
            <h1 className="text-2xl font-bold mb-4 text-[#163D5C]"
              style={{ fontFamily: 'Arial, sans-serif' }}>
              News</h1>
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-4 text-white mt-10 mb-3 pl-10">
            <Link rel="stylesheet" href="/hcp/news">
              <span
                className="text-[#00A6A6] hover:underline cursor-pointer"
              // onClick={ }
              >
                Show All
              </span>
            </Link>
          </div>

        </div>

        <div className="px-4 sm:px-8 lg:px-54">
          <hr className="border-t border-black my-6" />
        </div>
        <div className="w-full px-4 sm:px-8 lg:px-54 bg-white">
          <div className="flex gap-4 overflow-x-auto pb-4">
            {/* Single Card */}
            {[...Array(15)].map((_, index) => (
              // <Link key={index} href={`/details/${index}`}>
              <div
                key={index}
                className=" relative min-w-[350px] max-w-[350px] bg-white border border-[#E0E6ED] rounded-2xl shadow-md  flex-shrink-0"
                onClick={() => handleCardClick(index)}
              >
                {/* Image and Subcategory */}
                <div className="absolute top left-4 flex items-center space-x-2 cursor-pointer mt-2">
                  <img
      src="/images/home/news.svg"
      alt="Heart Icon"
      className="w-5 h-5"
    />
                  <span className="text-sm text-[#263A81] font-medium hover:underline">Medical News</span>
                </div>

                <div className="mb-10 ml-4 mt-10">
                  <h3 className="text-base font-bold text-gray-800">
                    Global and country-level frequencies of hypertriglyceridemia and combined hyperlipidemia in CHD
                  </h3>
                </div>

                {/* Title/Description */}
                <div className="mb-10 ml-4">
                  <p className="text-base  text-gray-800">
                    Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata
                  </p>
                </div>
                {/* <div className="mb-5 ml-4">
                  <button
                    className="w-full sm:w-fit bg-[#E0E6ED] text-black  text-xs sm:text-sm px-4 py-2 rounded-3xl border-2 border-[#E0E6ED] hover:bg-blue-700 transition whitespace-nowrap cursor-pointer"
                    style={{ fontFamily: 'Arial, sans-serif' }}
                  >

                    Read Full Article
                  </button>
                </div> */}
                <div className="mb-5 ml-4 sm:ml-4">
                  <button
                    className="w-fit bg-[#E0E6ED] text-black text-xs sm:text-sm px-3 py-1 sm:px-4 sm:py-2 rounded-3xl border-2 border-[#E0E6ED] hover:bg-blue-700 transition whitespace-nowrap cursor-pointer"
                    style={{ fontFamily: 'Arial, sans-serif' }}
                  >
                    Read Full Article
                  </button>
                </div>
              </div>
              // </Link>
            ))}
          </div>
        </div>

        {/* Upcoming events Section */}

        <div className="bg-[#163D5C] pb-10">
          <div
            className="w-full flex items-start justify-between  flex flex-col sm:flex-row w-full px-4 sm:px-8 lg:px-54 "
          >
            {/* Left Side */}
            <div className="max-w-md mt-10 mb-3">
              <h1 className="text-2xl font-bold mb-4 text-[#FFFFFF]"
                style={{ fontFamily: 'Arial, sans-serif' }}>
                See all the upcoming events</h1>
            </div>

            {/* Right Side */}
            <div className="flex items-center gap-4 text-white mt-10 mb-3 pl-10">
              {/* <button
                className="w-full sm:w-fit bg-[#E0E6ED] text-black  text-xs sm:text-sm px-4 py-2 rounded-xl border-2 border-[#E0E6ED] hover:bg-blue-700 transition whitespace-nowrap cursor-pointer"
                style={{ fontFamily: 'Arial, sans-serif' }}
              >

                View calendar
              </button> */}
              <ProtectedLinkButton label="View calendar" href="/hcp/calendar" />
            </div>

          </div>

          <div className="px-4 sm:px-8 lg:px-54">
            <hr className="border-t border-black-100 my-6" />
          </div>
          <div className="w-full px-4 sm:px-8 lg:px-54 ">
            <div className="flex gap-4 overflow-x-auto pb-4">
              {/* Single Card */}
              {[...Array(15)].map((_, index) => (
                <div
                  key={index}
                  className=" relative min-w-[350px] max-w-[350px] bg-white rounded-2xl shadow-md  flex-shrink-0"
                >
                  {/* Image and Subcategory */}
                  <div className="mt-5">
                    <span className="text-sm text-[#AA7305] font-semibold ml-4">August 15,2025</span>
                  </div>

                  <div className="mb-5 ml-4 mt-5">
                    <h3 className="text-base font-bold text-gray-800">
                      Global and country-level frequencies of hypertriglyceridemia and combined hyperlipidemia in CHD
                    </h3>
                  </div>

                  {/* Title/Description */}
                  <div className="mb-5 ml-4 sm:ml-4">
                    <button
                      className="w-fit bg-[#E0E6ED] text-black text-xs sm:text-sm px-3 py-1 sm:px-4 sm:py-2 rounded-3xl border-2 border-[#E0E6ED] hover:bg-blue-700 transition whitespace-nowrap cursor-pointer"
                      style={{ fontFamily: 'Arial, sans-serif' }}
                      onClick={(e) => {
                        handleCardClick(index);
                      }}
                    >

                      View event details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Spotlight Section */}

        <div
          className="w-full flex items-start justify-between  flex flex-col sm:flex-row w-full px-4 sm:px-8 lg:px-54 bg-[#FFFFFF]"
        >
          {/* Left Side */}
          <div className="max-w-md mt-10 mb-3">
            <h1 className="text-2xl font-bold mb-4 text-black"
              style={{ fontFamily: 'Arial, sans-serif' }}>
              Spotlight</h1>
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-4 text-white mt-10 mb-3 pl-10">
            <Link rel="stylesheet" href="/hcp/spotlights">
              <span
                className="text-[#00A6A6] hover:underline cursor-pointer"
              // onClick={ }
              >
                Show All
              </span>
            </Link>
          </div>

        </div>

        <div className="px-4 sm:px-8 lg:px-54 ">
          <hr className="border-t border-black my-6" />
        </div>
        <div className="w-full px-4 sm:px-8 lg:px-54 pb-20 bg-[#FFFFFF]">
          <div className="flex gap-4 overflow-x-auto pb-4">
            {[...Array(15)].map((_, index) => (
              <div
                key={index}
                className="relative min-w-[600px] max-w-[600px] bg-white border border-[#E0E6ED] rounded-2xl shadow-md flex-shrink-0 overflow-hidden pl-2 pt-2 pb-2"
              >
                {/* Flex container to align image and content side by side */}
                <div className="flex h-full">
                  {/* Left Side Thumbnail */}
                  <img
                    src="/images/home/card-thumbnail.jpg"
                    alt="Thumbnail"
                    className="w-48 h-full object-cover rounded-l-2xl"
                  />

                  {/* Right Side Content */}
                  <div className="flex flex-col justify-between pl-3 w-full">
                    {/* Category Label */}
                    <div className="flex items-center space-x-2 cursor-pointer">
                      <img
      src="/images/home/spotlight.svg"
      alt="Heart Icon"
      className="w-5 h-5"
    />
                      <span className="text-sm text-[#163D5C] font-medium hover:underline">
                        Spotlight
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-base font-bold text-gray-800 mt-2">
                      Global and country-level frequencies of hypertriglyceridemia and combined hyperlipidemia in CHD
                    </h3>

                    {/* Description */}
                    <p className="text-sm text-gray-700 mt-2 line-clamp-4">
                      Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor...
                    </p>

                    {/* Button */}
                    <button
                      className="mt-4 w-fit bg-[#E0E6ED] text-black text-xs sm:text-sm px-3 py-1 sm:px-4 sm:py-2 rounded-3xl border-2 border-[#E0E6ED] hover:bg-blue-700 transition whitespace-nowrap cursor-pointer"
                      style={{ fontFamily: 'Arial, sans-serif' }}
                      onClick={(e) => {
                        handleCardClick(index);
                      }}
                    >
                      Read Full Highlight
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>


        <div className="flex flex-col sm:flex-row w-full bg-[#E0E6ED]">
          {/* Left: Existing Content */}
          <div className="w-full sm:w-2/3">
            {/* mission section */}
            <div className="w-full flex flex-col sm:flex-row px-4 sm:px-8 lg:px-54">
              {/* Left Side */}
              <div className="w-full sm:w-auto mt-10 mb-8">
                <img src="/images/home/mission-thumbnail.png" alt="Hero" className="w-full sm:w-50 md:max-w-sm h-auto object-cover" />
              </div>
              {/* Right Side */}
              <div className="max-w-md mt-9 mb-10 ml-0 sm:ml-5">
                <h1 className="text-2xl font-bold mb-4 text-[#163D5C]" style={{ fontFamily: 'Arial, sans-serif' }}>Mission</h1>
                <p className="text-sm text-gray-700 mt-2">Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et</p>
              </div>
            </div>

            {/* vision section */}
            <div className="w-full flex flex-col sm:flex-row px-4 sm:px-8 lg:px-54">
              {/* Left Side */}
              <div className="w-full sm:w-auto mt-5 mb-8">
                <img src="/images/home/vision-thumbnail.png" alt="Hero" className="w-full sm:w-50 md:max-w-sm h-auto object-cover" />
              </div>
              {/* Right Side */}
              <div className="max-w-md mb-10 ml-0 sm:ml-5 mt-4">
                <h1 className="text-2xl font-bold mb-4 text-[#163D5C]" style={{ fontFamily: 'Arial, sans-serif' }}>Vision</h1>
                <p className="text-sm text-gray-700 mt-2">Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et</p>
              </div>
            </div>
          </div>

          {/* Right: New Image */}
          <div className="w-full sm:w-1/3 flex justify-center items-center p-4">
            <img src="/images/home/mission-vision-right-image.png" alt="Right Side" className="w-full max-w-xs object-contain" />
          </div>
        </div>


        {/* Partners Section */}
        <div
          className="w-[90%] mx-auto px-4 mt-20 mb-20 pb-5"
          style={{ backgroundColor: 'white' }}
        >
          <div className="w-full flex justify-center px-4 sm:px-8 lg:px-44 ">
            <div className="max-w-md mt-10 text-center">
              <h1
                className="text-2xl font-bold mb-2 text-black"
                style={{ fontFamily: 'Arial, sans-serif' }}
              >
                Our Partners
              </h1>
            </div>
          </div>

          <div className="px-4 sm:px-8 lg:px-25">
            <hr className="border-t border-black my-6" />
          </div>

          {/* Partner Logos */}
          <div className="px-4 sm:px-8 lg:px-54 mb-10">
            <div className="flex flex-wrap justify-center gap-6 items-center">
              {/* Replace src with your actual logo URLs */}
              <img src="/images/home/partnerlogo.png" alt="Partner 1" className="w-40 h-40 object-contain" />
              <img src="/images/home/partnerlogo.png" alt="Partner 2" className="w-40 h-40 object-contain" />
              <img src="/images/home/partnerlogo.png" alt="Partner 3" className="w-40 h-40 object-contain" />
              <img src="/images/home/partnerlogo.png" alt="Partner 4" className="w-40 h-40 object-contain" />
              <img src="/images/home/partnerlogo.png" alt="Partner 5" className="w-40 h-40 object-contain" />
            </div>
          </div>
        </div>

      </div>
    </Layout>
  );
}
