import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { RetroLayout } from '@/components/retro/RetroLayout';
import { RetroWindow } from '@/components/retro/RetroWindow';
import { PAST_QUESTIONS } from '@/data/mockArchive';
import { Printer, Download, ArrowLeft, Bookmark } from 'lucide-react';
export function QuestionReaderPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const question = PAST_QUESTIONS.find(q => q.id === id);
  if (!question) {
    return (
      <RetroLayout>
        <RetroWindow title="Error_404.err">
          <div className="p-10 text-center space-y-4">
            <h2 className="text-xl text-red-600 font-bold">FILE NOT FOUND</h2>
            <p>The requested question record could not be retrieved from the database.</p>
            <button onClick={() => navigate(-1)} className="retro-btn">Return</button>
          </div>
        </RetroWindow>
      </RetroLayout>
    );
  }
  return (
    <RetroLayout>
      <div className="max-w-4xl mx-auto h-full flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <button onClick={() => navigate(-1)} className="retro-btn flex items-center gap-1">
            <ArrowLeft className="w-4 h-4" /> Back
          </button>
        </div>
        <RetroWindow 
          title={`Reader - ${question.title}.doc`}
          className="flex-1"
        >
          <div className="flex flex-col h-full bg-[#f8f8f8] border border-gray-300 p-1">
            {/* Toolbar */}
            <div className="bg-retro-gray border-b border-gray-400 p-2 flex gap-4">
              <button className="flex items-center gap-1 text-xs hover:bg-gray-300 p-1" title="Print Document">
                <Printer className="w-4 h-4" /> Print
              </button>
              <button className="flex items-center gap-1 text-xs hover:bg-gray-300 p-1" title="Download Offline">
                <Download className="w-4 h-4" /> Save
              </button>
              <button className="flex items-center gap-1 text-xs hover:bg-gray-300 p-1" title="Bookmark">
                <Bookmark className="w-4 h-4" /> Bookmark
              </button>
            </div>
            {/* Document Content */}
            <div className="flex-1 overflow-auto p-8 font-serif leading-relaxed text-black max-w-2xl mx-auto bg-white shadow-sm mt-4 mb-4">
              <div className="text-center border-b-2 border-black pb-4 mb-8">
                <h1 className="text-2xl font-bold uppercase tracking-widest">{question.level} PAST QUESTIONS</h1>
                <p className="text-lg">{question.subject} - {question.year}</p>
                <p className="text-sm italic">Difficulty: {question.difficulty}</p>
              </div>
              <div className="whitespace-pre-line text-lg">
                {question.content}
              </div>
              <div className="mt-20 pt-8 border-t border-gray-300 text-center text-xs text-gray-500">
                End of Document - CyberSankofa Digital Archive
              </div>
            </div>
          </div>
        </RetroWindow>
      </div>
    </RetroLayout>
  );
}