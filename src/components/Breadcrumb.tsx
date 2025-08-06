import { usePathname } from 'next/navigation';
import Link from 'next/link';

interface BreadcrumbProps {
  textColor?: string; // Accept Tailwind text color classes
}

const Breadcrumb = ({ textColor = 'text-black' }: BreadcrumbProps) => {
  const pathname = usePathname();
  const segments = pathname.split('/').filter((seg) => seg && seg !== 'hcp');

  const formatSegment = (segment: string) =>
    segment.charAt(0).toUpperCase() + segment.slice(1);

  const items = segments.map((segment, index) => {
    const href = '/' + ['hcp', ...segments.slice(0, index + 1)].join('/');
    const isLast = index === segments.length - 1;

    return (
      <span key={href} className={textColor}>
        {!isLast ? (
          <>
            <Link href={href} className={`${textColor} hover:underline`}>
              {formatSegment(segment)}
            </Link>
            <span className={`mx-2 ${textColor}`}>{'>'}</span>
          </>
        ) : (
          <span className={`font-semibold ${textColor}`}>
            {formatSegment(segment)}
          </span>
        )}
      </span>
    );
  });

  return (
    <div className={`py-2 text-sm ${textColor}`}>
      <Link href="/" className={`${textColor} hover:underline`}>
        Home
      </Link>
      {segments.length > 0 && <span className={`mx-2 ${textColor}`}>{'>'}</span>}
      {items}
    </div>
  );
};

export default Breadcrumb;
