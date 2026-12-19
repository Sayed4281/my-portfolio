import Link from 'next/link';

interface BrandLogoProps {
  className?: string;
  showFullName?: boolean;
  dark?: boolean;
}

export default function BrandLogo({
  className = '',
  showFullName = true,
  dark = false,
}: BrandLogoProps) {
  return (
    <Link href="/" className={`inline-flex items-center gap-3 group cursor-pointer ${className}`}>
      <div
        className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center font-heading font-black text-base sm:text-lg transition-transform duration-300 group-hover:-rotate-6 shrink-0 ${
          dark
            ? 'bg-[#B8F83D] text-[#0B0D11]'
            : 'bg-[#0B0D11] text-[#F7F6F2] group-hover:bg-[#1D4ED8]'
        }`}
      >
        S<span className={dark ? 'text-[#0B0D11]' : 'text-[#B8F83D]'}>.</span>
      </div>

      {showFullName && (
        <div className="flex flex-col leading-none">
          <span
            className={`font-heading font-extrabold text-base sm:text-lg tracking-tight whitespace-nowrap transition-colors ${
              dark ? 'text-[#F7F6F2]' : 'text-[#0B0D11] group-hover:text-[#1D4ED8]'
            }`}
          >
            Sayed Shahloob P
          </span>
          <span
            className={`hidden sm:block font-mono text-[10px] tracking-wider uppercase mt-0.5 ${
              dark ? 'text-[#9CA3AF]' : 'text-[#6B7280]'
            }`}
          >
            Full-Stack Dev &bull; Tech Lead
          </span>
        </div>
      )}
    </Link>
  );
}
