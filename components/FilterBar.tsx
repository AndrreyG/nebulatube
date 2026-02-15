
import React, { useState } from 'react';
import { CATEGORIES } from '../constants';

const FilterBar: React.FC = () => {
  const [active, setActive] = useState("All");

  return (
    <div className="sticky top-14 z-30 bg-[#0f0f0f]/90 backdrop-blur-md px-4 py-3 flex gap-3 overflow-x-auto no-scrollbar border-b border-zinc-900/50">
      {CATEGORIES.map((cat) => (
        <button
          key={cat}
          onClick={() => setActive(cat)}
          className={`
            whitespace-nowrap px-4 py-1.5 rounded-xl text-sm font-medium transition-all duration-300
            ${active === cat 
              ? 'bg-white text-black shadow-[0_0_15px_rgba(255,255,255,0.4)]' 
              : 'bg-zinc-800 text-white hover:bg-zinc-700 hover:shadow-[0_0_10px_rgba(255,0,0,0.2)]'
            }
          `}
        >
          {cat}
        </button>
      ))}
    </div>
  );
};

export default FilterBar;
