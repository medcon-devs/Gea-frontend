import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-6">
      <h1 className="text-3xl md:text-5xl font-bold mb-8 text-center text-primary text-gray-800">
        Welcome to Global Education Academy
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-12">
        {/* Healthcare Professional */}
        <Link href="/hcp/login" className="text-center group">
          <div className="border rounded-xl overflow-hidden shadow-md hover:shadow-xl transition duration-300">
            <img
              src="/images/hcp.avif" // Place image inside /public/hcp.jpg
              alt="Healthcare Professional"
              width={400}
              height={300}
              className="object-cover w-full"
            />
            <div className="p-4">
              <h2 className="text-xl font-semibold group-hover:text-primary text-gray-800">
                I’m a Healthcare Professional
              </h2>
            </div>
          </div>
        </Link>

        {/* Normal User */}
        <Link href="/user/login" className="text-center group">
          <div className="border rounded-xl overflow-hidden shadow-md hover:shadow-xl transition duration-300">
            <img
              src="/images/normal-user.jpg" // Place image inside /public/user.jpg
              alt="Normal User"
              width={400}
              height={200}
              className="object-cover w-full"
            />
            <div className="p-4">
              <h2 className="text-xl font-semibold group-hover:text-primary text-gray-800">
                I’m a General User
              </h2>
            </div>
          </div>
        </Link>
      </div>

      {/* Description */}
      <div className="max-w-3xl text-center text-gray-700 text-lg">
        <p className="mb-4">
          Global Education Academy empowers medical professionals and general users with reliable, up-to-date, and interactive learning resources.
        </p>
        <p>
          Select your category to get started with expert-led courses, live events, podcasts, and more.
        </p>
      </div>
    </div>
  );
}
