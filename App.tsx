
import React, { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import HootAI from './components/HootAI';
import StudyMaterials from './components/StudyMaterials';
import VideoHub from './components/VideoHub';
import Marketplace from './components/Marketplace';
import Dashboard from './components/Dashboard';
import FlyingOwl from './components/FlyingOwl';
import YouTubeSection from './components/YouTubeSection';
import Logo from './components/Logo';
import VideoPlayerModal from './components/VideoPlayerModal';
import BackgroundBooks from './components/BackgroundBooks';
import { Board, VideoLecture } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedClass, setSelectedClass] = useState<number | null>(null);
  const [selectedBoard, setSelectedBoard] = useState<Board | null>(null);
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [playingVideo, setPlayingVideo] = useState<VideoLecture | null>(null);

  const renderContent = () => {
    switch (activeTab) {
      case 'materials':
        return (
          <div className="relative">
             <div className="lg:hidden p-4 bg-white border-b border-slate-200 flex justify-between items-center sticky top-0 z-10">
                <p className="text-sm font-bold text-slate-700">Explore Content</p>
                <button 
                  onClick={() => setIsSidebarOpen(true)}
                  className="bg-blue-50 text-blue-600 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" /></svg>
                  Filters
                </button>
             </div>
             <StudyMaterials filterClass={selectedClass} filterBoard={selectedBoard} filterSubject={selectedSubject} />
          </div>
        );
      case 'videos':
        return (
          <div className="relative">
             <div className="lg:hidden p-4 bg-white border-b border-slate-200 flex justify-between items-center sticky top-0 z-10">
                <p className="text-sm font-bold text-slate-700">Video Library</p>
                <button 
                  onClick={() => setIsSidebarOpen(true)}
                  className="bg-blue-50 text-blue-600 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" /></svg>
                  Filters
                </button>
             </div>
             <VideoHub filterClass={selectedClass} filterSubject={selectedSubject} />
          </div>
        );
      case 'youtube':
        return <YouTubeSection />;
      case 'shop':
        return <Marketplace />;
      case 'dashboard':
      default:
        return <Dashboard setActiveTab={setActiveTab} onPlayVideo={setPlayingVideo} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 relative overflow-x-hidden">
      <BackgroundBooks />
      <Header activeTab={activeTab} setActiveTab={setActiveTab} onSearch={setSearchQuery} />
      
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar Component handles its own desktop vs mobile view */}
        {(activeTab === 'materials' || activeTab === 'videos') && (
          <Sidebar 
            selectedClass={selectedClass} setSelectedClass={setSelectedClass}
            selectedBoard={selectedBoard} setSelectedBoard={setSelectedBoard}
            selectedSubject={selectedSubject} setSelectedSubject={setSelectedSubject}
            isOpen={isSidebarOpen}
            onClose={() => setIsSidebarOpen(false)}
          />
        )}
        
        <main className="flex-1 overflow-y-auto custom-scrollbar relative">
          {renderContent()}
          
          {/* Footer Area */}
          <footer className="mt-20 p-6 md:p-8 border-t border-slate-200 bg-white/80 backdrop-blur-sm">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
              <div className="flex items-center gap-2">
                <Logo className="w-8 h-8" />
                <span className="font-bold text-blue-900">Hootopia.in</span>
              </div>
              <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 text-sm font-medium text-slate-500">
                <a href="#" className="hover:text-blue-600">Privacy Policy</a>
                <a href="#" className="hover:text-blue-600">Terms of Service</a>
                <a href="#" className="hover:text-blue-600">Contact Support</a>
              </div>
              <div className="text-xs text-slate-400 text-center">
                © 2023 Hootopia.in. Nurturing Intelligent Minds.
              </div>
            </div>
          </footer>
        </main>
      </div>

      {/* Global Modals & Mascot */}
      <VideoPlayerModal video={playingVideo} onClose={() => setPlayingVideo(null)} />
      <FlyingOwl />
      <HootAI />
    </div>
  );
};

export default App;
