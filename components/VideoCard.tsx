
import React from 'react';
import { MoreVertical } from 'lucide-react';
import { Video } from '../types';

interface VideoCardProps {
  video: Video;
}

const VideoCard: React.FC<VideoCardProps> = ({ video }) => {
  return (
    <div className="flex flex-col gap-3 group cursor-pointer perspective-1000">
      {/* Thumbnail Container */}
      <div className="relative aspect-video rounded-2xl overflow-hidden bg-zinc-800 transition-all duration-500 ease-out 
        group-hover:scale-[1.03] group-hover:rotate-1 group-hover:shadow-[0_0_30px_rgba(255,0,0,0.3)] group-hover:z-10 ring-0 hover:ring-2 ring-red-500/50">
        <img 
          src={video.thumbnail} 
          alt={video.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute bottom-2 right-2 bg-black/80 px-1.5 py-0.5 rounded text-xs font-bold text-white tracking-wider">
          {video.duration}
        </div>
        {/* Play Overlay */}
        <div className="absolute inset-0 bg-red-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center scale-0 group-hover:scale-100 transition-transform duration-500 delay-75 shadow-lg">
                <div className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[14px] border-l-white border-b-[8px] border-b-transparent ml-1"></div>
            </div>
        </div>
      </div>

      {/* Meta Content */}
      <div className="flex gap-3 px-1">
        <div className="flex-shrink-0">
          <div className="w-9 h-9 rounded-full overflow-hidden border-2 border-transparent group-hover:border-red-500 transition-all duration-300 shadow-md">
            <img 
              src={video.channelAvatar} 
              alt={video.channelName} 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <div className="flex flex-col flex-1 overflow-hidden">
          <h3 className="text-white font-bold leading-tight line-clamp-2 text-[15px] group-hover:text-red-400 transition-colors duration-300">
            {video.title}
          </h3>
          <div className="text-zinc-400 text-sm mt-1 hover:text-white transition-colors">
            {video.channelName}
          </div>
          <div className="text-zinc-400 text-xs mt-0.5 font-medium">
            {video.views} • {video.timestamp}
          </div>
        </div>
        <div className="opacity-0 group-hover:opacity-100 transition-opacity">
          <button className="p-1 hover:bg-zinc-800 rounded-full text-zinc-300">
            <MoreVertical size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;
