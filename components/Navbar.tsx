'use client';

import Link from 'next/link';
import { Sparkles, Plus, User } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="border-b bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-2 font-bold text-xl text-indigo-600">
              <Sparkles className="w-6 h-6" />
              <span>PromptShare</span>
            </Link>
          </div>
          
          <div className="hidden sm:flex items-center gap-6 text-sm font-medium">
            <Link href="/" className="text-gray-600 hover:text-indigo-600">Feed</Link>
            <Link href="/upload" className="flex items-center gap-1 text-gray-600 hover:text-indigo-600">
              <Plus className="w-4 h-4" />
              Upload
            </Link>
            <Link href="/login" className="flex items-center gap-1 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700">
              <User className="w-4 h-4" />
              Login
            </Link>
          </div>

          <div className="sm:hidden flex items-center gap-4">
            <Link href="/upload" className="text-gray-600"><Plus className="w-6 h-6" /></Link>
            <Link href="/login" className="text-gray-600"><User className="w-6 h-6" /></Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
