import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { RetroLayout } from '@/components/retro/RetroLayout';
import { RetroWindow } from '@/components/retro/RetroWindow';
import { RetroCard } from '@/components/retro/RetroCard';
import { PAST_QUESTIONS, SUBJECTS } from '@/data/mockArchive';
import { Folder, FileText, ChevronRight, Search } from 'lucide-react';
export function BrowsePage() {
  const { level } = useParams();
  const navigate = useNavigate();
  const currentLevel = level === 'SHS' ? 'SHS' : 'JHS';
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const subjects = SUBJECTS[currentLevel as keyof typeof SUBJECTS];
  const filteredQuestions = PAST_QUESTIONS.filter(q => 
    q.level === currentLevel && 
    (!selectedSubject || q.subject === selectedSubject) &&
    q.title.toLowerCase().includes(searchQuery.toLowerCase())
  );
  return (
    <RetroLayout>
      <div className="flex flex-col md:flex-row gap-6 h-full">
        {/* Navigation Sidebar */}
        <RetroWindow title={`Explorer - ${currentLevel}`} className="w-full md:w-64 h-full">
          <div className="space-y-2">
            <h3 className="font-bold border-b border-gray-300 pb-1 mb-2">Subjects</h3>
            <div className="space-y-1">
              <div 
                onClick={() => setSelectedSubject(null)}
                className={`flex items-center gap-2 p-1 cursor-pointer hover:bg-retro-blue hover:text-white ${!selectedSubject ? 'bg-retro-blue text-white' : ''}`}
              >
                <Folder className="w-4 h-4" />
                <span>All Subjects</span>
              </div>
              {subjects.map(sub => (
                <div 
                  key={sub}
                  onClick={() => setSelectedSubject(sub)}
                  className={`flex items-center gap-2 p-1 cursor-pointer hover:bg-retro-blue hover:text-white ${selectedSubject === sub ? 'bg-retro-blue text-white' : ''}`}
                >
                  <Folder className="w-4 h-4" />
                  <span>{sub}</span>
                </div>
              ))}
            </div>
          </div>
        </RetroWindow>
        {/* Main Content Area */}
        <div className="flex-1 flex flex-col gap-4">
          <RetroWindow title="Archive_Files">
            <div className="space-y-4">
              <div className="flex items-center gap-2 bg-gray-100 p-2 border-b border-gray-300">
                <Search className="w-4 h-4" />
                <input 
                  type="text" 
                  placeholder="Search archives..."
                  className="bg-transparent outline-none flex-1 text-sm"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredQuestions.length > 0 ? (
                  filteredQuestions.map(q => (
                    <RetroCard 
                      key={q.id} 
                      onClick={() => navigate(`/question/${q.id}`)}
                      className="flex flex-col gap-2 border-dashed border-gray-400"
                    >
                      <div className="flex items-center gap-2 text-retro-blue font-bold">
                        <FileText className="w-5 h-5" />
                        <span className="truncate">{q.title}</span>
                      </div>
                      <div className="flex justify-between text-[10px] text-gray-600 uppercase">
                        <span>{q.subject}</span>
                        <span>{q.year}</span>
                      </div>
                      <div className={`text-[10px] px-1 w-fit border ${
                        q.difficulty === 'Hard' ? 'border-red-500 text-red-500' : 
                        q.difficulty === 'Medium' ? 'border-orange-500 text-orange-500' : 'border-green-500 text-green-500'
                      }`}>
                        {q.difficulty}
                      </div>
                    </RetroCard>
                  ))
                ) : (
                  <div className="col-span-full py-20 text-center text-gray-400">
                    <p>No files found in directory.</p>
                  </div>
                )}
              </div>
            </div>
          </RetroWindow>
        </div>
      </div>
    </RetroLayout>
  );
}