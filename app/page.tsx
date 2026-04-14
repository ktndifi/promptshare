'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import PromptCard from '@/components/PromptCard';
import { Sparkles, Search } from 'lucide-react';

export default function Home() {
  const [prompts, setPrompts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPrompts() {
      const { data, error } = await supabase
        .from('prompts')
        .select('*')
        .order('created_at', { ascending: false });

      if (data) setPrompts(data);
      setLoading(false);
    }
    fetchPrompts();
  }, []);

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center space-y-4 py-8">
        <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
          Unlock the Power of <span className="text-indigo-600 underline decoration-indigo-200">AI Prompts</span>
        </h1>
        <p className="max-w-2xl mx-auto text-lg text-gray-500">
          Discover, share, and collaborate on the most effective prompts for ChatGPT, Midjourney, and more.
        </p>
        
        {/* Search Mockup */}
        <div className="max-w-xl mx-auto relative mt-8">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Search prompts by title or category..." 
            className="w-full pl-10 pr-4 py-3 rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white shadow-sm transition-all"
          />
        </div>
      </div>

      {/* Feed Section */}
      <div>
        <div className="flex items-center gap-2 mb-6">
          <Sparkles className="w-5 h-5 text-indigo-500" />
          <h2 className="text-xl font-bold text-gray-900">Latest Community Prompts</h2>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div key={n} className="h-48 bg-gray-200 animate-pulse rounded-xl"></div>
            ))}
          </div>
        ) : prompts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {prompts.map((prompt) => (
              <PromptCard 
                key={prompt.id}
                id={prompt.id}
                title={prompt.title}
                description={prompt.description}
                category={prompt.category}
                createdAt={prompt.created_at}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-300">
            <p className="text-gray-500">No prompts shared yet. Be the first!</p>
          </div>
        )}
      </div>
    </div>
  );
}
