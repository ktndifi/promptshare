'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useParams, useRouter } from 'next/navigation';
import MarkdownRenderer from '@/components/MarkdownRenderer';
import { Copy, Check, ArrowLeft, Calendar, Tag } from 'lucide-react';

export default function PromptDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [prompt, setPrompt] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    async function fetchPrompt() {
      const { data, error } = await supabase
        .from('prompts')
        .select('*')
        .eq('id', id)
        .single();

      if (data) setPrompt(data);
      setLoading(false);
    }
    if (id) fetchPrompt();
  }, [id]);

  const handleCopy = () => {
    navigator.clipboard.writeText(prompt.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) return <div className="text-center py-20 animate-pulse">Loading prompt...</div>;
  if (!prompt) return <div className="text-center py-20">Prompt not found.</div>;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <button 
        onClick={() => router.back()}
        className="flex items-center gap-2 text-gray-500 hover:text-indigo-600 transition-colors text-sm font-medium"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Feed
      </button>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        {/* Header */}
        <div className="p-8 border-b bg-gray-50/50">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-indigo-600 text-white uppercase tracking-wider">
              <Tag className="w-3 h-3" />
              {prompt.category}
            </span>
            <span className="flex items-center gap-1.5 text-gray-400 text-sm">
              <Calendar className="w-4 h-4" />
              {new Date(prompt.created_at).toLocaleDateString()}
            </span>
          </div>
          <h1 className="text-3xl font-extrabold text-gray-900 mb-4">{prompt.title}</h1>
          <p className="text-lg text-gray-600 leading-relaxed italic border-l-4 border-indigo-200 pl-4">
            "{prompt.description}"
          </p>
        </div>

        {/* Content Section */}
        <div className="p-8 space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest">Prompt Body</h2>
            <button 
              onClick={handleCopy}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-bold text-sm transition-all ${
                copied 
                ? 'bg-green-100 text-green-700' 
                : 'bg-indigo-50 text-indigo-600 hover:bg-indigo-100'
              }`}
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copied ? 'Copied!' : 'Copy to Clipboard'}
            </button>
          </div>
          
          <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
            <MarkdownRenderer content={prompt.content} />
          </div>
        </div>
      </div>

      <div className="p-6 bg-indigo-50 rounded-xl border border-indigo-100 text-center">
        <p className="text-indigo-700 text-sm">
          Want to share your own prompts? <span className="font-bold underline cursor-pointer" onClick={() => router.push('/upload')}>Upload here</span>.
        </p>
      </div>
    </div>
  );
}
