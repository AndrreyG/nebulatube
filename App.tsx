
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import FilterBar from './components/FilterBar';
import VideoCard from './components/VideoCard';
import { MOCK_VIDEOS } from './constants';

const App: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen flex flex-col bg-[#0f0f0f] text-white selection:bg-red-600 selection:text-white">
      <Navbar onMenuToggle={() => setSidebarOpen(!sidebarOpen)} />
      
      <div className="flex flex-1 pt-14">
        <Sidebar isOpen={sidebarOpen} />
        
        <main className={`flex-1 transition-all duration-300 ${sidebarOpen ? 'md:ml-64' : 'ml-0'}`}>
          <div className="max-w-[1600px] mx-auto">
            <FilterBar />
            
            <div className="p-4 sm:p-6 lg:p-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-x-5 gap-y-10">
                {MOCK_VIDEOS.map((video) => (
                  <VideoCard key={video.id} video={video} />
                ))}
              </div>
              
              {/* Load More Visual Placeholder */}
              <div className="mt-16 flex flex-col items-center justify-center gap-4 py-10 border-t border-zinc-900">
                 <div className="w-12 h-12 border-4 border-zinc-800 border-t-red-600 rounded-full animate-spin"></div>
                 <p className="text-zinc-500 font-medium tracking-widest text-sm uppercase animate-pulse">Scanning Nebula Content...</p>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Decorative Neon Background Element */}
      <div className="fixed -bottom-40 -left-40 w-96 h-96 bg-red-600/10 rounded-full blur-[120px] pointer-events-none z-0"></div>
      <div className="fixed -top-40 -right-40 w-96 h-96 bg-purple-600/5 rounded-full blur-[120px] pointer-events-none z-0"></div>
    </div>
  );
};

export default App;
