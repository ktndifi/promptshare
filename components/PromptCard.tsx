import Link from 'next/link';
import { MessageSquare, Calendar, ChevronRight } from 'lucide-react';

interface PromptCardProps {
  id: string;
  title: string;
  description: string;
  category: string;
  createdAt: string;
}

export default function PromptCard({ id, title, description, category, createdAt }: PromptCardProps) {
  const formattedDate = new Date(createdAt).toLocaleDateString();

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
          {category}
        </span>
        <div className="flex items-center text-gray-400 text-xs gap-1">
          <Calendar className="w-3 h-3" />
          {formattedDate}
        </div>
      </div>
      
      <h3 className="text-lg font-semibold text-gray-900 mb-2 truncate">{title}</h3>
      <p className="text-gray-600 text-sm mb-6 line-clamp-3">
        {description}
      </p>

      <div className="flex justify-between items-center mt-auto">
        <Link 
          href={`/prompt/${id}`}
          className="inline-flex items-center text-indigo-600 font-medium text-sm hover:text-indigo-700 gap-1"
        >
          View Prompt
          <ChevronRight className="w-4 h-4" />
        </Link>
        <div className="flex items-center text-gray-400 gap-1">
          <MessageSquare className="w-4 h-4" />
          <span className="text-xs">Copy</span>
        </div>
      </div>
    </div>
  );
}
