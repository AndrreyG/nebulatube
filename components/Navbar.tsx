
import React, { useState } from 'react';
import { Menu, Search, Mic, Video, Bell, User, Youtube } from 'lucide-react';

interface NavbarProps {
  onMenuToggle: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onMenuToggle }) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 h-14 bg-[#0f0f0f] flex items-center justify-between px-4 z-50">
      <div className="flex items-center gap-4">
        <button 
          onClick={onMenuToggle}
          className="p-2 hover:bg-zinc-800 rounded-full transition-colors duration-200"
        >
          <Menu size={24} />
        </button>
        <div className="flex items-center gap-1 cursor-pointer group">
          <div className="relative">
            <Youtube size={30} className="text-red-600 group-hover:drop-shadow-[0_0_8px_rgba(220,38,38,0.8)] transition-all" fill="currentColor" />
          </div>
          <span className="font-bold text-xl tracking-tighter">NebulaTube</span>
        </div>
      </div>

      <div className="hidden md:flex flex-1 max-w-[720px] items-center gap-4 px-10">
        <div className={`flex flex-1 items-center bg-[#121212] border ${isFocused ? 'border-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.3)]' : 'border-zinc-800'} rounded-full transition-all duration-300`}>
          <div className={`pl-4 ${isFocused ? 'flex' : 'hidden'}`}>
            <Search size={18} className="text-zinc-400" />
          </div>
          <input 
            type="text" 
            placeholder="Search" 
            className="w-full bg-transparent px-4 py-2 outline-none text-white placeholder:text-zinc-500"
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
          />
          <button className="bg-zinc-800 px-5 py-2 rounded-r-full border-l border-zinc-700 hover:bg-zinc-700 transition-colors">
            <Search size={20} className="text-zinc-300" />
          </button>
        </div>
        <button className="p-2.5 bg-zinc-800 hover:bg-zinc-700 rounded-full transition-colors flex-shrink-0">
          <Mic size={20} />
        </button>
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        <button className="p-2 hover:bg-zinc-800 rounded-full transition-colors hidden sm:block">
          <Video size={22} />
        </button>
        <button className="p-2 hover:bg-zinc-800 rounded-full transition-colors hidden sm:block relative">
          <Bell size={22} />
          <span className="absolute top-1 right-1 bg-red-600 text-[10px] px-1 rounded-full border border-[#0f0f0f]">9+</span>
        </button>
        <button className="p-1 border-2 border-transparent hover:border-red-500 rounded-full transition-all duration-300 overflow-hidden">
          <div className="w-8 h-8 bg-gradient-to-br from-red-500 to-purple-600 rounded-full flex items-center justify-center">
            <User size={20} className="text-white" />
          </div>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
