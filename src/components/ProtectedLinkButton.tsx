// components/ProtectedLinkButton.tsx
'use client';
import { useRouter } from 'next/navigation';

type Props = {
  label: string;
  href: string;
};

const ProtectedLinkButton = ({ label, href }: Props) => {
  const router = useRouter();

  const handleClick = () => {
    const token = localStorage.getItem('token');
    if (token) {
      router.push(href);
    } else {
      router.push('/hcp/login'); // redirect to login if token is missing
    }
  };

  return (
    <button
      onClick={handleClick}
      className="w-full sm:w-fit bg-[#E0E6ED] text-black text-xs sm:text-sm px-4 py-2 rounded-xl border-2 border-[#E0E6ED] hover:bg-blue-700 transition whitespace-nowrap cursor-pointer"
      style={{ fontFamily: 'Arial, sans-serif' }}
    >
      {label}
    </button>
  );
};

export default ProtectedLinkButton;
