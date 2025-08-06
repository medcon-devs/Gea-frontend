import Breadcrumb from "@/components/Breadcrumb";
import Layout from "@/components/Layout";


export default function AccountPage() {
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
    <div className="max-w-md mt-10 mb-10">
      <img
        src="/images/courses/intro-img.png"
        alt="Hero"
        className="w-full max-w-[300px] sm:max-w-sm mx-auto"
      />
    </div>

    {/* Right Side */}
    <div className="flex flex-col w-full ml-0 sm:ml-20 mt-10 mb-10">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between w-full">
        {/* Name */}
        <div className="max-w-md mb-4 sm:mb-0">
          <h1>Name</h1>
        </div>

        {/* Edit Profile Button */}
        <div className="max-w-md">
          <button
            className="w-full sm:w-fit bg-[#AA7305] text-white text-xs sm:text-sm px-4 py-1 rounded-3xl border-2 border-[#AA7305] hover:bg-[#C69D4B] transition whitespace-nowrap cursor-pointer"
            style={{ fontFamily: 'Arial, sans-serif' }}
          >
            Edit profile
          </button>
        </div>
      </div>

      {/* Divider under Name + Button */}
      <hr className="border-t border-black mt-4" />
      <div className="mt-2">
        <p>email</p>
      </div>
    </div>
  </div>

  {/* Main Section Divider */}
  <div className="px-4 sm:px-8 lg:px-54">
    <hr className="border-t border-black my-6" />
  </div>
</div>

    </Layout>
  );
}