import { useState, useEffect } from "react";
import { useRouter } from 'next/navigation';
import Modal from 'react-modal';
import { Document, Page, pdfjs } from "react-pdf";
import Breadcrumb from "@/components/Breadcrumb";
import Layout from "@/components/Layout";

pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;


export default function AccountPage() {

const latestcardData = [
    {
      id: 11,
      image: '/images/home/latestcard/card-thumbnail-1.jpg',
      duration: 'CPD Accredited',
      title: 'Global and country-level frequencies of hypertriglyceridemia',
      category: 'Course',
      btntxt:'Continue',
      icon: (
        <img
          src="/images/home/latestcard/course.svg"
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
      btntxt:'Continue',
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
      duration: 'CPD Accredited',
      title: 'APOC3 Inhibition: New Frontiers Managing Patients with FCS & SHTG',
      category: 'Course',
      btntxt:'Continue',
      icon: (
        <img
          src="/images/home/latestcard/course.svg"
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
      btntxt:'Continue',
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
      duration: 'CPD Accredited',
      title: 'Global and country-level frequencies of hypertriglyceridemia',
      category: 'Course',
      btntxt:'Continue',
      icon: (
        <img
          src="/images/home/latestcard/course.svg"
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
      btntxt:'Continue',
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
      duration: 'CPD Accredited',
      title: 'APOC3 Inhibition: New Frontiers Managing Patients with FCS & SHTG',
      category: 'Course',
      btntxt:'Continue',
      icon: (
        <img
          src="/images/home/latestcard/course.svg"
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
      btntxt:'Continue',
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
      duration: 'CPD Accredited',
      title: 'Global and country-level frequencies of hypertriglyceridemia',
      category: 'Course',
      btntxt:'Continue',
      icon: (
        <img
          src="/images/home/latestcard/course.svg"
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
      btntxt:'Continue',
      icon: (
        <img
          src="/images/home/latestcard/course.svg"
          alt="Heart Icon"
          className="w-5 h-5"
        />
      )
    },
  ];

const certificateData = [
  {
    id: 1,
    image: "/images/home/latestcard/card-thumbnail-1.jpg", // replace with actual thumbnail path
    title: "Cardiology Masterclass",
    duration: "2 hours",
    category: "Healthcare",
    pdfUrl: "https://medcon.ae/emailer/servier/Procoralan%20Emailer%20Checklist%206.pdf",
  },
  {
    id: 2,
    image: "/images/home/latestcard/card-thumbnail-1.jpg",
    title: "Diabetes Awareness",
    duration: "1.5 hours",
    category: "Wellness",
    pdfUrl: "https://medcon.ae/emailer/servier/Procoralan%20Emailer%20Checklist%206.pdf",
  },
  // Add more dummy items if needed
];


  const itemsPerPage = 5; // 4 per row × 2 rows
const totalPages = Math.ceil(latestcardData.length / itemsPerPage);

const [currentPage, setCurrentPage] = useState(1);
const [token, setToken] = useState<string | null>(null);
const router = useRouter();
const [courses,setCourses] = useState(false);
const [activeTab, setActiveTab] = useState('courses');
const [selectedPdf, setSelectedPdf] = useState(null);
const [isModalOpen, setIsModalOpen] = useState(false);

const paginatedData = latestcardData.slice(
  (currentPage - 1) * itemsPerPage,
  currentPage * itemsPerPage
);

 useEffect(() => {
    const savedToken = localStorage.getItem('token');
    console.log("Header token:", savedToken);
    setToken(savedToken);
  }, []);


const handleCardClick = (id: number) => {
    if (token) {
      router.push(`/hcp/courses/details/${id}`);
    } else {
      router.push('/hcp/login');
    }
  };

const openPreview = (pdfUrl : any) => {
    setSelectedPdf(pdfUrl);
    setIsModalOpen(true);
  };

  const closePreview = () => {
    setIsModalOpen(false);
    setSelectedPdf(null);
  };

  const downloadPDF = (url: string, filename: string) => {
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", filename); // Set filename
  link.setAttribute("target", "_blank");   // Optional: opens in new tab if download fails
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

console.log("active tab",activeTab)
  return (
    <Layout>
    <div className="w-full px-4 sm:px-8 lg:px-54 bg-white">
  {/* Breadcrumb */}
  <div className="w-full flex">
    <Breadcrumb />
  </div>

  {/* Main Content Row */}
  <div className="w-full flex flex-col sm:flex-row items-start justify-between">
    {/* Left Side */}
    <div className="max-w-md mt-10 ">
      <img
        src="/images/courses/intro-img.png"
        alt="Hero"
        className="w-full max-w-[381px] sm:max-w-[381px] mx-auto rounded"
      />
    </div>

    {/* Right Side */}
    <div className="flex flex-col w-full ml-0 sm:ml-10 mt-10 ">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between w-full">
        {/* Name */}
        <div className="max-w-md mb-4 sm:mb-0">
          <h1 className="font-bold text-lg">John Doe</h1>
        </div>

        {/* Edit Profile Button */}
        <div className="max-w-md">
          <button
            className="w-full sm:w-fit bg-[#AA7305] text-white text-xs sm:text-sm px-4 py-1 rounded-3xl border-2 border-[#AA7305] hover:bg-[#C69D4B] transition whitespace-nowrap cursor-pointer"
            style={{ fontFamily: 'Arial, sans-serif' }}
          >
            Edit Profile
          </button>
        </div>
      </div>

      {/* Divider under Name + Button */}
      <hr className="border-t border-black mt-4" />
      <div className="mt-2">
        <p>johndoe@gmail.com</p>
      </div>

      <div className="mt-5">
        <p>Contact information:</p>

        {/* Contact info table */}
        <table className="w-3/4 mt-2 text-sm text-gray-700">
  <tbody>
    <tr>
      <td className=" font-semibold whitespace-nowrap">Profession:</td>
      <td className="">Doctor</td>
      <td className=" font-semibold whitespace-nowrap">Country:</td>
      <td>United Arab Emirates</td>
    </tr>
    <tr>
      <td className=" font-semibold whitespace-nowrap">Specialization:</td>
      <td className="">Cardiovascular</td>
      <td className=" font-semibold whitespace-nowrap">Phone:</td>
      <td>+971 52 123 4567</td>
    </tr>
  </tbody>
</table>
      </div>
      <hr className="border-t border-black mt-4" />
    </div>
  </div>

  {/* Buttons below */}
  <div className="w-full flex flex-col gap-2 sm:flex-row items-start justify-between mb-5 mt-2">
    <button
  onClick={() => setActiveTab('courses')}
  className={`flex-1 py-2 rounded cursor-pointer ${
    activeTab === 'courses' ? 'bg-[#AA7305] text-white' : 'bg-gray-300 text-gray-600'
  }`}
>
  Enrolled Courses
</button>

<button
  onClick={() => setActiveTab('certificates')}
  className={`flex-1 py-2 rounded cursor-pointer ${
    activeTab === 'certificates' ? 'bg-[#AA7305] text-white' : 'bg-gray-300 text-gray-600'
  }`}
>
  My Certificates
</button>

<button
  onClick={() => setActiveTab('bookmarks')}
  className={`flex-1 py-2 rounded cursor-pointer ${
    activeTab === 'bookmarks' ? 'bg-[#AA7305] text-white' : 'bg-gray-300 text-gray-600'
  }`}
>
  Bookmarks
</button>
  </div>
  {activeTab === 'courses' && 
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
  {paginatedData.map((card) => (
    <div
      key={card.id}
      className="relative bg-white border border-[#E0E6ED] rounded-2xl shadow-md cursor-pointer min-h-[320px]" // increased height
      onClick={() => handleCardClick(card.id)}
    >
      <div className="flex items-center">
        <img
          src={card.image}
          alt="Thumbnail"
          className="rounded-lg object-cover w-full h-32"
        />
      </div>

      <span className="text-sm text-gray-600 font-semibold ml-4">
        {card.duration}
      </span>

      <div className="ml-4">
        <h3 className="text-base font-bold text-gray-800 mb-4"> {/* spacing added */}
          {card.title}
        </h3>
      </div>

      <div className="absolute bottom-4 left-4 flex items-center space-x-2">
        {card.icon}
        <span className="text-sm text-[#00A6A6] font-medium hover:underline">
          {card.category}
        </span>
      </div>

      <div className="absolute bottom-4 right-4 flex items-center space-x-2">
        <button
          onClick={() => handleCardClick(card.id)}
          className="px-3 py-1 rounded-2xl hover:bg-gray-200 bg-[#1D99D7] text-white cursor-pointer"
        >
          {card.btntxt}
        </button>
      </div>
    </div>
  ))}
</div>
}
{activeTab === 'certificates' &&<div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {certificateData.map((card) => (
          <div
            key={card.id}
            className="relative bg-white border border-[#E0E6ED] rounded-2xl shadow-md min-h-[320px] p-4"
          >
            <img
              src={card.image}
              alt="Certificate Thumbnail"
              className="rounded-lg object-cover w-full h-32"
            />

            <span className="text-sm text-gray-600 font-semibold mt-3 block">
              {card.duration}
            </span>

            <h3 className="text-base font-bold text-gray-800 mt-2">{card.title}</h3>

            <div className="text-sm text-[#00A6A6] font-medium mt-1">
              {card.category}
            </div>

            <div className="absolute bottom-4 right-4 left-4 flex justify-between">
              <button
                onClick={() => openPreview(card.pdfUrl)}
                className="px-3 py-1 rounded-2xl hover:bg-gray-200 bg-[#1D99D7] text-white text-sm"
              >
                Preview
              </button>
              <button
                onClick={() => downloadPDF(card.pdfUrl, `certificate-${card.id}.pdf`)}
                className="px-3 py-1 rounded-2xl hover:bg-gray-200 bg-[#AA7305] text-white text-sm"
              >
                Download
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* PDF Preview Modal */}
      {isModalOpen && (
  <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
    <div className="bg-white p-6 rounded max-w-3xl w-full max-h-[90vh] overflow-auto relative">
      <button
        onClick={closePreview}
        className="absolute top-1 right-1 text-red-500 font-bold cursor-pointer"
      >
        Close
      </button>

      {selectedPdf && (
        <iframe
          src={selectedPdf}
          className="w-full h-[80vh]"
          title="PDF Preview"
        />
      )}
    </div>
  </div>
)}
    </div>}

</div>


    </Layout>
  );
}