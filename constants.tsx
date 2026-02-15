
import React from 'react';
import { 
  Home, 
  Compass, 
  PlaySquare, 
  Clock, 
  ThumbsUp, 
  History, 
  Library, 
  Flame, 
  Music2, 
  Gamepad2, 
  Trophy,
  UserCircle2,
  Settings,
  Flag,
  HelpCircle,
  MessageSquare
} from 'lucide-react';
import { Video, NavItem } from './types';

export const CATEGORIES = [
  "All", "Gaming", "Music", "Live", "Programming", "Artificial Intelligence", 
  "Cyberpunk", "Podcasts", "Mixes", "Animations", "Design", "Hardware", "News"
];

export const SIDEBAR_ITEMS: NavItem[] = [
  { icon: <Home size={20} />, label: "Home", active: true },
  { icon: <Compass size={20} />, label: "Shorts" },
  { icon: <Library size={20} />, label: "Subscriptions" },
];

export const LIBRARY_ITEMS: NavItem[] = [
  { icon: <History size={20} />, label: "History" },
  { icon: <PlaySquare size={20} />, label: "Your videos" },
  { icon: <Clock size={20} />, label: "Watch later" },
  { icon: <ThumbsUp size={20} />, label: "Liked videos" },
];

export const EXPLORE_ITEMS: NavItem[] = [
  { icon: <Flame size={20} />, label: "Trending" },
  { icon: <Music2 size={20} />, label: "Music" },
  { icon: <Gamepad2 size={20} />, label: "Gaming" },
  { icon: <Trophy size={20} />, label: "Sports" },
];

export const MORE_ITEMS: NavItem[] = [
  { icon: <Settings size={20} />, label: "Settings" },
  { icon: <Flag size={20} />, label: "Report history" },
  { icon: <HelpCircle size={20} />, label: "Help" },
  { icon: <MessageSquare size={20} />, label: "Send feedback" },
];

export const MOCK_VIDEOS: Video[] = Array.from({ length: 16 }).map((_, i) => ({
  id: `v-${i}`,
  thumbnail: `https://picsum.photos/seed/${i + 123}/640/360`,
  title: [
    "Exploring the Neon City - A Cyberpunk Journey",
    "How I built a React App in 10 Minutes",
    "Top 10 AI tools you need in 2024",
    "Lofi Hip Hop Radio - Beats to Study/Relax to",
    "The Future of Web Design is Glowing",
    "Understanding Quantum Computing Simply",
    "Exploring the Hidden Caves of Iceland",
    "Cooking the Perfect Wagyu Steak"
  ][i % 8],
  channelName: ["Nebula Labs", "Code Master", "Future Tech", "Zen Vibes", "Pixel Perfect", "Science Daily", "Nature TV", "Chef Max"][i % 8],
  channelAvatar: `https://picsum.photos/seed/${i + 456}/100/100`,
  views: `${(Math.random() * 900 + 10).toFixed(1)}K views`,
  timestamp: `${Math.floor(Math.random() * 23 + 1)} hours ago`,
  duration: `${Math.floor(Math.random() * 15 + 2)}:${Math.floor(Math.random() * 59).toString().padStart(2, '0')}`,
  category: CATEGORIES[Math.floor(Math.random() * (CATEGORIES.length - 1)) + 1]
}));
