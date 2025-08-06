'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Breadcrumb from "@/components/Breadcrumb";
import Layout from "@/components/Layout";
import Link from 'next/link';

const modulesData = [
  {
    id: 1,
    title: 'Innovative Approaches to Managing CKM Syndrome and HFmrEF/HFpEF',
    videoUrl: 'https://res.cloudinary.com/medcon-dam/video/upload/v1751272891/MedInteract/c20xlitlqnnw9nwolr7h.mp4',
    thumbnail: '/images/courses/thumbnail1.png',
    description: 'This module covers innovative treatment strategies for CKM Syndrome.',
  },
  {
    id: 2,
    title: 'Personalized Therapy in Heart Failure Management',
    videoUrl: 'https://res.cloudinary.com/medcon-dam/video/upload/v1738646434/Mobile_Banner_Slide_xuay6u.mp4',
    thumbnail: '/images/courses/thumbnail2.png',
    description: 'This module explains how to tailor therapies to individual patient needs.',
  },
  {
    id: 3,
    title: 'Future Directions in Heart Disease Research',
    videoUrl: 'https://res.cloudinary.com/medcon-dam/video/upload/v1751272891/MedInteract/c20xlitlqnnw9nwolr7h.mp4',
    thumbnail: '/images/courses/thumbnail3.png',
    description: 'This module highlights the latest research and upcoming treatments.',
  },
];

const CourseDetails = () => {
  const params = useParams();
  const id = params?.id;

  const [startcourse, setStartCourse] = useState(false);
  // const [selectedModule, setSelectedModule] = useState<number | null>(1);

  const [selectedModuleIndex, setSelectedModuleIndex] = useState(0);
  const [completedModules, setCompletedModules] = useState<number[]>([]);

  const handleMarkAsComplete = () => {
    const moduleId = modulesData[selectedModuleIndex].id;
    if (!completedModules.includes(moduleId)) {
      setCompletedModules((prev) => [...prev, moduleId]);
    }
  };

  const isModuleCompleted = (id: number) => completedModules.includes(id);
  const isModuleAccessible = (index: number) => {
    if (index === 0) return true;
    return completedModules.includes(modulesData[index - 1].id);
  };

  const selectedModule = modulesData[selectedModuleIndex];
  const isCurrentModuleCompleted = isModuleCompleted(selectedModule.id);
  const allModulesCompleted = completedModules.length === modulesData.length;

  if (!id) {
    return null; // or loading screen
  }

  const handleCardClick = () => {
    console.log("button clicked success")
    setStartCourse(true)
  };

  return (
    <Layout>
      <div className="w-full px-4 sm:px-8 lg:px-54 py-10 bg-white text-gray-800">
        {/* Header Section */}
        <h1 className="text-2xl font-bold mb-6">
          Innovative Approaches to Managing CKM Syndrome and HFmrEF/HFpEF
        </h1>
        <div>
          <hr className="border-t border-black my-4" />
        </div>


        {/* Hero Section */}
        {startcourse ? (
          <div className="flex flex-col lg:flex-row gap-6">
      {/* Left: Video Section */}
      <div className="rounded-lg w-full lg:w-full bg-white">
        {/* Time and Accreditation */}
        <div className="flex items-start space-x-3">
          <div className="text-blue-500">
            <img src="/images/courses/time-small.svg" alt="Icon" className="w-5 h-5" />
          </div>
          <div><p>15 mins</p></div>
          <div className="text-blue-500">
            <img src="/images/courses/cme-small.svg" alt="Icon" className="w-5 h-5" />
          </div>
          <div><p>CPD accredited</p></div>
        </div>

        {/* Video Player */}
        <div className="mt-5 p-0 flex-1 relative">
          <video
            key={selectedModule.videoUrl}
            controls
            className="w-full max-w-[1000px] h-auto block m-0 p-0"
            poster={selectedModule.thumbnail}
          >
            <source src={selectedModule.videoUrl} type="video/mp4" />
            Your browser does not support the video tag.
          </video>

          {/* Mark as Complete Button */}
          <div className="mt-4 flex justify-end">
            <button
              className={`px-4 py-2 rounded text-white ${
                isCurrentModuleCompleted ? 'bg-gray-400 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700'
              }`}
              onClick={handleMarkAsComplete}
              disabled={isCurrentModuleCompleted}
            >
              {isCurrentModuleCompleted ? 'Completed ✅' : 'Mark as Complete'}
            </button>
          </div>
        </div>

        {/* Module Description */}
        <div className="mt-6">
          <h2 className="text-xl font-bold mb-2">{selectedModule.title}</h2>
          <p className="text-gray-700">{selectedModule.description}</p>
        </div>
      </div>

      {/* Right: Module List */}
      <div className="px-6 rounded-lg w-full lg:w-1/2 space-y-4 bg-white">
        <div><strong>Modules</strong></div>

        {modulesData.map((mod, index) => {
          const isCompleted = isModuleCompleted(mod.id);
          const isAccessible = isModuleAccessible(index);
          const isSelected = selectedModuleIndex === index;

          return (
            <div
              key={mod.id}
              className={`flex items-start border border-gray-300 p-4 rounded transition cursor-pointer ${
                isSelected ? 'bg-[#AA7305] text-white' : isAccessible ? 'hover:bg-gray-50' : 'bg-gray-100 text-gray-400 cursor-not-allowed'
              }`}
              onClick={() => isAccessible && setSelectedModuleIndex(index)}
            >
              <div>
                <strong>Module {mod.id}:</strong><br />
                {mod.title}
                {isCompleted && <div className="text-sm text-green-600 mt-1">✓ Completed</div>}
              </div>
            </div>
          );
        })}

        <div><hr className="border-t border-black my-6" /></div>

        {/* Quiz Section */}
        <div><strong>Quiz / Clinical Case</strong></div>

        <div
          className={`flex items-start border p-4 rounded transition ${
            allModulesCompleted
              ? 'cursor-pointer hover:bg-gray-50 border-gray-300 text-black'
              : 'cursor-not-allowed bg-gray-100 text-gray-400 border-gray-200'
          }`}
          onClick={() => {
            if (allModulesCompleted) {
              console.log('Navigate to Quiz');
            }
          }}
        >
          <div>{allModulesCompleted ? 'Start Quiz / Clinical Case' : 'Complete all modules to unlock quiz'}</div>
        </div>
      </div>
    </div>

        ) : (
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Left: Image */}
            <img
              src="/images/courses/thumbnail.png" // Replace with actual image
              alt="Course"
              className="w-full lg:w-3/4 rounded-md object-cover"
            />

            {/* Right: Details Card */}

            <div className="px-6 rounded-lg w-full lg:w-full space-y-4 bg-white">
              {/* Module */}
              <div className="flex items-start space-x-3 border border-gray-300 p-4 rounded">
                <div className="text-blue-500">
                  {/* Icon for Module (e.g., Book) */}
                  <img
                    src="/images/courses/module.svg"
                    alt="Heart Icon"
                    className="w-15 h-15"
                  />
                </div>
                <div>
                  <strong>Module:</strong><br />3 sessions
                </div>
              </div>

              {/* Length */}
              <div className="flex items-start space-x-3 border border-gray-300 p-4 rounded">
                <div className="text-green-500">
                  <img
                    src="/images/courses/length.svg"
                    alt="Heart Icon"
                    className="w-15 h-15"
                  />
                </div>
                <div>
                  <strong>Length:</strong><br />1 hour module
                </div>
              </div>

              {/* CME Points */}
              <div className="flex items-start space-x-3 border border-gray-300 p-4 rounded">
                <div className="text-red-500">
                  <img
                    src="/images/courses/cme.svg"
                    alt="Heart Icon"
                    className="w-15 h-15"
                  />
                </div>
                <div>
                  <strong>CME Points:</strong><br />1 CME point
                </div>
              </div>

              {/* Button */}
              <div className="flex items-start space-x-3  rounded">
                <Link href={"/"}>
                  <div className="text-red-500">
                    <img
                      src="/images/courses/save.svg"
                      alt="Heart Icon"
                      className="w-19 h-19"
                    />
                  </div>
                </Link>
                <div className="flex items-center">
                  <button className="bg-[#AA7305] hover:bg-[#e09b1c] text-white font-semibold text-md py-2 px-2 rounded min-w-[210px] min-h-[60px] mt-2 cursor-pointer"
                    onClick={() => handleCardClick()}
                  >
                    START COURSE
                  </button>
                </div>
              </div>
            </div>

          </div>)}


        {!startcourse && <div>
          {/* Introduction Section */}
          <div className="mt-10 bg-[#F5F7FA] p-5">
            <h2 className="text-lg font-bold mb-2">Introduction</h2>
            <hr className="border-t border-black my-6" />
            <p className="text-sm leading-6">
              This module focuses on the significance of timely insulin initiation to achieve optimal glycemic control and the importance of insulin in managing patients with Type 2 Diabetes (T2D). Insulin initiation can arrest the progressive decline of beta cell function leading to a substantial reduction in HbA1c and longer complication-free surviva for patients with T2D. An array of insulin types such as basal, premix and post prandial insulins, along with their initiation and intensification strategles have been discussed in the module. Furthermore, barriers to adherence of insulin therapy and methods to overcome these barriers to avoid treatment burden have also been highlighted.
              {/* Add full paragraph here */}
            </p>
          </div>

          {/* Lecture List */}
          <div className="mt-6">
            <h2 className="text-lg font-bold mb-2">
              This educational course consists of the following lecture:
            </h2>
            <hr className="border-t border-black my-6" />
            <ol className="list-disc pl-6 text-sm space-y-1">
              <li>Introducing insulin in Type 2 Diabetes Mellitus patients</li>
              <li>Reaching glycemic targets with basal insulin – is it enough?</li>
              <li>Barriers for adherence to insulin therapy and practical guidelines to overcome barriers</li>
            </ol>
          </div>

          {/* Learning Outcomes */}
          <div className="mt-6">
            <h2 className="text-lg font-bold mb-2">
              After watching the presentation, the learner should be able to:
            </h2>
            <hr className="border-t border-black my-6" />
            <ul className="list-disc pl-6 text-sm space-y-1">
              <li>Acquire a knowledge of the varied types and methods of insulin initiation strategies available for patients with T2D and recognize intensification options for patient with diabetes based on international guidelines</li>
              <li>Highlight insights from current guidelines to initiate insulin for achieving glycemic control and minimizing the incidence of complications</li>
              <li>List common physician and patient barriers to adherence of insulin therapy</li>
              <li>Focus on patient education to help patients recognize the ease and comfort with which insulins can be incorporated into treatment regimens</li>
            </ul>
          </div>

          {/* Expert Faculty */}
          <div className="mt-6">
            <hr className="border-t border-black my-6" />
            <h2 className="text-lg font-bold mb-4">Expert Faculty:</h2>

            <div className="flex flex-wrap gap-6">
              {/* Faculty Card */}
              {[1, 2, 3].map((index) => (
                <div
                  key={index}
                  className="flex w-full md:w-[48%]  rounded-lg  items-start gap-4"
                >
                  <img
                    src={`/images/courses/fac-${index}.png`}
                    alt={`Faculty ${index}`}
                    className="w-20 h-20 object-cover"
                  />
                  <div>
                    {index === 1 && (
                      <>
                        <p className="font-semibold text-sm">Dr. Cecilin Kootin-Sanwu</p>
                        <p className="text-xs">Endocrinologist</p>
                        <p className="text-xs">Greater Accra Regional Hospital, Ghana</p>
                      </>
                    )}
                    {index === 2 && (
                      <>
                        <p className="font-semibold text-sm">Prof. Rabstone Kolawole</p>
                        <p className="text-xs">Consultant Physician/Endocrinologist</p>
                        <p className="text-xs">Obafemi Awolowo University Teaching Hospital</p>
                        <p className="text-xs">Osun state, Nigeria</p>
                      </>
                    )}
                    {index === 3 && (
                      <>
                        <p className="font-semibold text-sm">Dr. Chinooo Ekwueme</p>
                        <p className="text-xs whitespace-pre-line">
                          Consultant Endocrinologist,
                          {"\n"}Federal Medical Center,
                          {"\n"}Abuja, Nigeria
                        </p>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>


          {/* Target Audience */}
          <div className="mt-6">
            <hr className="border-t border-black my-6" />
            <h2 className="text-lg font-bold mb-2">Target Audience:</h2>
            <p className="text-sm leading-6">
              This educational activity is designed for general practitioners, family physicians, endocrinologists, diabetologists, cardiologists and other healthcare professionals with an interest in the management of type 2 diabetes in adults.
            </p>
          </div>

          {/* CME Note */}
          <div className="mt-6 bg-[#263A81] p-4 rounded-md text-sm text-white font-medium">
            <h2 className="text-md font-bold mb-2">CME Accreditation:</h2>
            <p>This module has been approved by the CPD Certification Service for 1 CPD credit.</p>
          </div>
        </div>}
      </div>
    </Layout>
  );
};

export default CourseDetails;
