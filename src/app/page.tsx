// app/reddit/page.tsx
"use client";

import React from "react";

export const SITE_CONFIG = {
  siteKey: "reddit",
  title: "Reddit — Hassan",
  heroTitle: "Welcome to Hassan's Reddit",
  posts: [
    {
      title: "Hassan builds UI like a pro with Next.js",
      votes: 340,
      comments: 45,
      img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "Ask Hassan: How to get started with Tailwind CSS?",
      votes: 210,
      comments: 30,
      img: "https://images.unsplash.com/photo-1505685296765-3a2736de412f?auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "Hassan’s students share their success stories 🎉",
      votes: 500,
      comments: 60,
      img: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=600&q=80"
    }
  ],
  trending: ["r/NextJS", "r/HassanDev", "r/WebDesign", "r/Teachers", "r/AItools"]
};

const Header: React.FC = () => (
  <header className="bg-white border-b px-6 py-3 flex items-center justify-between sticky top-0 z-50">
    <h1 className="text-2xl font-bold text-orange-600">Reddit Hassan</h1>
    <input
      type="text"
      placeholder="Search Hassan communities..."
      className="px-3 py-2 rounded-md border w-1/2"
    />
    <button className="bg-orange-600 text-white px-4 py-2 rounded-md">
      Sign In
    </button>
  </header>
);

const SidebarLeft: React.FC = () => (
  <aside className="w-64 bg-gray-50 border-r p-4 hidden md:block min-h-screen">
    <h2 className="font-bold mb-4">Communities</h2>
    <ul className="space-y-2 text-blue-600">
      <li>r/HassanDev</li>
      <li>r/NextJS</li>
      <li>r/WebDesign</li>
      <li>r/Teachers</li>
    </ul>
  </aside>
);

const PostCard: React.FC<{
  title: string;
  votes: number;
  comments: number;
  img: string;
}> = ({ title, votes, comments, img }) => (
  <div className="bg-white border rounded-md shadow-sm mb-6 flex">
    <div className="w-16 bg-gray-100 flex flex-col items-center justify-center text-gray-700">
      <button className="text-lg">⬆️</button>
      <span className="font-bold">{votes}</span>
      <button className="text-lg">⬇️</button>
    </div>
    <div className="flex-1 p-4">
      <h3 className="font-semibold mb-2">{title}</h3>
      <img src={img} alt={title} className="w-full h-48 object-cover rounded-md mb-3" />
      <p className="text-sm text-gray-500">{comments} comments</p>
    </div>
  </div>
);

const Feed: React.FC<{ config: typeof SITE_CONFIG }> = ({ config }) => (
  <main className="flex-1 p-6 bg-gray-100">
    {config.posts.map((p, i) => (
      <PostCard key={i} {...p} />
    ))}
  </main>
);

const SidebarRight: React.FC<{ trending: string[] }> = ({ trending }) => (
  <aside className="w-80 bg-gray-50 border-l p-6 hidden lg:block">
    <div className="bg-white p-4 rounded-md shadow-md">
      <h3 className="font-bold mb-3">Trending Communities</h3>
      <ul className="space-y-2">
        {trending.map((t, i) => (
          <li key={i} className="text-blue-600">
            {t}
          </li>
        ))}
      </ul>
    </div>
  </aside>
);

const Footer: React.FC = () => (
  <footer className="bg-white border-t text-sm text-gray-500 py-4 text-center">
    © {new Date().getFullYear()} Reddit Hassan — All rights reserved.
  </footer>
);

export default function Page() {
  const config = SITE_CONFIG;
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex flex-1">
        <SidebarLeft />
        <Feed config={config} />
        <SidebarRight trending={config.trending} />
      </div>
      <Footer />
    </div>
  );
}
