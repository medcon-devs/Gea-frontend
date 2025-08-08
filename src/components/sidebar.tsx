'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Search } from 'lucide-react';

type SidebarProps = {
    className?: string;
};

export default function Sidebar({ className }: SidebarProps) {
    const pathname = usePathname();

    const navItems = [
        { label: 'Mythbusters', href: '/hcp/podcast', icon: '/images/sidebar/mythbusters.svg' },
        { label: 'SkillStation', href: '/hcp/courses', icon: '/images/sidebar/skillstation.svg' },
        { label: 'ClinFlash', href: '/hcp/news', icon: '/images/sidebar/clinflash.svg' },
        { label: 'GEA Live', href: '/hcp/events', icon: '/images/sidebar/gealive.svg' },
        { label: 'Insight Bites', href: '/hcp/news', icon: '/images/sidebar/insightbites.svg' },
        { label: 'About us', href: '/hcp/about', icon: '/images/sidebar/aboutus.svg' },
    ];

    const shortcuts = [
        { label: 'My Courses', href: '/hcp/couses', icon: '/images/sidebar/mycourse.svg' },
        { label: 'Contact us', href: '/hcp/contact', icon: '/images/sidebar/contactus.svg' },
    ];

    const latestcardData = [
        {
            id: 1,
            image: '/images/home/latestcard/card-thumbnail-1.jpg',
            duration: 'August 15, 2025',
            title: 'Global and country-level frequencies of hypertriglyceridemia',
            category: 'Cardiology',
            icon: (
                <img
                    src="/images/home/latestcard/podcast.svg"
                    alt="Heart Icon"
                    className="w-4 h-4"
                />
            )
        }
    ]
    const handleCardClick = (index: number) => {

    };
    const courseCount = 6;
    return (
        <aside className="sticky top-0 h-screen w-57 bg-white border-r border-gray-200 flex-shrink-0 ml-15 mt-2 mr-2 rounded">
            {/* <div className="p-4 text-lg font-bold">Sidebar</div> */}
            <div className="relative mt-5 w-53 ml-2 mr-2">
                <input
                    type="text"
                    placeholder="Search by keywords..."
                    className="w-full py-2 pl-4 pr-10 rounded-md border border-gray bg-white text-sm focus:outline-none"
                />
                <button
                    className="absolute right-1 top-1.5 bg-[#263A81] hover:bg-[#1e2e66] text-white rounded-md w-7 h-7 flex items-center justify-center"
                >
                    <Search className="w-3.5 h-3.5" />
                </button>
            </div>

            <nav className="flex flex-col gap-2 p-1">
                {navItems.map((item) => (
                    <Link
                        key={item.href}
                        href={item.href}
                        className={`flex items-center gap-3 px-2 py-1 rounded-md transition ${pathname === item.href
                            ? 'bg-blue-100 text-blue-600 font-medium'
                            : 'text-gray-600 hover:bg-gray-100'
                            }`}
                    >
                        <img
                            src={item.icon} // Assuming icons are SVG files
                            alt={item.label}
                            className="w-5 h-5"
                        />
                        <span>{item.label}</span>
                    </Link>
                ))}
            </nav>
            <div className="px-4 sm:px-2 lg:px-3">
                <hr className="border-t border-black my-6" />
            </div>
            <div className="pl-2 text-lg font-bold">Shortcuts</div>
            <nav className="flex flex-col gap-2 p-1">
                {shortcuts.map((item) => (
                    <Link
                        key={item.href}
                        href={item.href}
                        className={`flex items-center justify-between gap-3 px-2 py-2 rounded-md transition ${pathname === item.href
                            ? 'bg-blue-100 text-blue-600 font-medium'
                            : 'text-gray-600 hover:bg-gray-100'
                            }`}
                    >
                        <div className="flex items-center gap-3">
                            <img src={item.icon} alt={item.label} className="w-5 h-5" />
                            <span>{item.label}</span>
                        </div>

                        {/* Show badge only for "My Courses" */}
                        {item.label === 'My Courses' && courseCount > 0 && (
                            <span className="inline-flex items-center justify-center px-2 py-0.5 text-xs font-bold leading-none text-white bg-red-600 rounded-full min-w-[20px] h-5">
                                {courseCount}
                            </span>
                        )}
                    </Link>
                ))}
            </nav>
            <div className="px-4 sm:px-2 lg:px-3">
                <hr className="border-t border-black my-6" />
            </div>
            <div className="pl-2 text-lg font-bold">Upcoming Events</div>

            <div className="w-full px-4 sm:px-8 lg:px-1 bg-white mt-5">
                <div className="flex gap-4  pb-4">
                    {/* Single Card */}
                    {latestcardData.map((card, index) => (
                        <div
                            key={card.id}
                            className="relative min-w-[203px] max-w-[203px] bg-white border border-[#E0E6ED] rounded-2xl shadow-md flex-shrink-0 ml-2"
                            onClick={() => handleCardClick(card.id)}
                        >
                            <span className="text-xs text-[#01778B]  ml-4">{card.duration}</span>

                            {/* Title/Description */}
                            <div className="mb-15 ml-4">
                                <h3 className="text-base font-bold text-gray-800 text-sm">
                                    {card.title}
                                </h3>
                            </div>

                            {/* Icon + Category at bottom left */}
                            <div className="absolute bottom-1 left-2 flex items-center space-x-2 cursor-pointer">
                                <button
                                    className="bg-[#01778B] text-white text-xs sm:text-sm px-2 py-1 rounded-3xl border-2 border-[#01778B] hover:bg-blue-700 transition whitespace-nowrap cursor-pointer"
                                    style={{ fontFamily: 'Arial, sans-serif' }}
                                >
                                    Register Now
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <div className=" lg:absolute bottom-4 w-full flex justify-center text-xs">
                2025: Global Education Academy
            </div>
        </aside>
    );
}
