'use client';

import Image from 'next/image';
import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-bl-slate text-white h-14 flex items-center">
      <div className="max-w-6xl mx-auto w-full px-6 lg:px-8 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/bllogo1grey.png"
            alt="Boundary Layer"
            width={140}
            height={32}
            className="brightness-0 invert"
            priority
          />
        </Link>
        <div className="flex items-center gap-6">
          <span className="text-sm font-medium text-gray-200">
            AI Use Case Intake
          </span>
        </div>
      </div>
    </nav>
  );
}
