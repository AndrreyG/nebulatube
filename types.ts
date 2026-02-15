
// Fix: Added React import to provide the 'React' namespace for types
import React from 'react';

export interface Video {
  id: string;
  thumbnail: string;
  title: string;
  channelName: string;
  channelAvatar: string;
  views: string;
  timestamp: string;
  duration: string;
  category: string;
}

export interface NavItem {
  // Fix: Used React.ReactNode which requires the React namespace to be available
  icon: React.ReactNode;
  label: string;
  active?: boolean;
}
