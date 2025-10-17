'use client';

import { Users } from 'lucide-react';
import Image from 'next/image';
import BackgroundGradient from '@/components/BackgroundGradient';

export default function AmbassadorsPage() {
  const ambassadors = [
    {
      badge: 'xAmbassador',
      name: 'cynthontheblock',
      handle: '@JardasPrs',
      tags: ['Adviser', 'Blockchain expert'],
      avatar: '/ambassadors/cynthon.png', // You'll need to add actual images
    },
    {
      badge: 'xAmbassador',
      name: 'cynthontheblock',
      handle: '@JardasPrs',
      tags: ['Adviser', 'Blockchain expert'],
      avatar: '/ambassadors/cynthon.png',
    },
    {
      badge: 'xAmbassador',
      name: 'cynthontheblock',
      handle: '@JardasPrs',
      tags: ['Adviser', 'Blockchain expert'],
      avatar: '/ambassadors/cynthon.png',
    },
    {
      badge: 'xAmbassador',
      name: 'cynthontheblock',
      handle: '@JardasPrs',
      tags: ['Adviser', 'Blockchain expert'],
      avatar: '/ambassadors/cynthon.png',
    },
    {
      badge: 'xAmbassador',
      name: 'cynthontheblock',
      handle: '@JardasPrs',
      tags: ['Adviser', 'Blockchain expert'],
      avatar: '/ambassadors/cynthon.png',
    },
    {
      badge: 'xAmbassador',
      name: 'cynthontheblock',
      handle: '@JardasPrs',
      tags: ['Adviser', 'Blockchain expert'],
      avatar: '/ambassadors/cynthon.png',
    },
  ];

  return (
    <main className="min-h-screen pt-20 relative overflow-hidden">
      <BackgroundGradient />
      
      <div className="w-full px-6 relative z-10">
        {/* Header Section */}
        <div className="pt-8 pl-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 flex items-center justify-center">
              <Users className="w-6 h-6 text-gray-400" />
            </div>
            <h1 className="text-3xl font-normal text-white">
              xCombinator <span className="font-semibold">Ambassadors</span>
            </h1>
          </div>
          <p className="text-gray-400 text-sm ml-11">
            Ambassadors are trusted builders connecting real projects with real expertise.
          </p>
        </div>

        {/* Ambassadors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-12 px-6 pb-32">
          {ambassadors.map((ambassador, index) => (
            <div 
              key={index} 
              className="bg-gradient-to-br from-white/[0.07] to-white/[0.02] backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:from-white/[0.12] hover:to-white/[0.05] transition-all duration-300 group relative"
            >
              {/* Content Container */}
              <div className="flex items-start justify-between gap-4">
                {/* Left Side - Text */}
                <div className="flex-1">
                  {/* Badge */}
                  <div className="mb-6">
                    <span className="text-xs text-gray-500">xAmbassador</span>
                  </div>

                  {/* Name */}
                  <h3 className="text-2xl font-semibold text-white mb-1">
                    {ambassador.name}
                  </h3>
                  
                  {/* Handle */}
                  <p className="text-gray-500 text-sm mb-6">
                    {ambassador.handle}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {ambassador.tags.map((tag, tagIndex) => (
                      <span 
                        key={tagIndex}
                        className="text-xs text-gray-400 bg-white/5 px-3 py-1.5 rounded-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right Side - Avatar */}
                <div className="flex-shrink-0">
                  <div className="w-28 h-28 rounded-full bg-gradient-to-br from-gray-800 to-gray-900 border border-white/10 overflow-hidden relative">
                    {/* Placeholder for avatar - replace with actual image */}
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="w-20 h-20 rounded-full bg-gradient-to-br from-red-500 via-blue-500 to-yellow-500 opacity-50"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Powered by Solana Footer */}
        <div className="fixed bottom-0 left-0 right-0 py-4 text-center z-20">
          <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
            <span>powered by</span>
            <div className="flex items-center gap-1">
            
              <span className="font-medium text-gray-400">SOLANA</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
