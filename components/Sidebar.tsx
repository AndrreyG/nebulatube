
import React from 'react';
import { NavItem } from '../types';
import { SIDEBAR_ITEMS, LIBRARY_ITEMS, EXPLORE_ITEMS, MORE_ITEMS } from '../constants';

interface SidebarProps {
  isOpen: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen }) => {
  const NavSection = ({ items, title }: { items: NavItem[], title?: string }) => (
    <div className="mb-4 pb-4 border-b border-zinc-800">
      {title && <h3 className="px-6 py-2 text-sm font-semibold text-zinc-400 uppercase tracking-wider">{title}</h3>}
      {items.map((item, idx) => (
        <button
          key={idx}
          className={`w-full flex items-center gap-5 px-6 py-2.5 rounded-lg transition-all duration-200 group
            ${item.active ? 'bg-zinc-800 text-white' : 'hover:bg-zinc-800 text-zinc-300 hover:text-white'}
          `}
        >
          <div className={`transition-transform duration-300 group-hover:scale-110 ${item.active ? 'text-red-500 drop-shadow-[0_0_5px_rgba(239,68,68,0.5)]' : ''}`}>
            {item.icon}
          </div>
          <span className="text-sm font-medium">{item.label}</span>
        </button>
      ))}
    </div>
  );

  return (
    <aside className={`
      fixed left-0 top-14 bottom-0 bg-[#0f0f0f] transition-all duration-300 z-40 overflow-y-auto
      ${isOpen ? 'w-64 opacity-100' : 'w-0 opacity-0 -translate-x-full'}
    `}>
      <div className="p-3">
        <NavSection items={SIDEBAR_ITEMS} />
        <NavSection title="Library" items={LIBRARY_ITEMS} />
        <NavSection title="Explore" items={EXPLORE_ITEMS} />
        <NavSection title="NebulaTube Pro" items={MORE_ITEMS} />
        
        <div className="px-6 py-4 text-xs text-zinc-500 leading-relaxed font-medium">
          <p>© 2024 NebulaTube LLC</p>
          <p className="mt-2">University Project Replica</p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
