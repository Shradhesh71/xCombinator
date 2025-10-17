'use client';

import { ArrowRight, Eye, Star, Code, Zap } from 'lucide-react';
import { useMemo, useState } from 'react';
import XAppleIcon from '@/components/Shared/xAppleIcon';
import BackgroundGradient from '@/components/BackgroundGradient';

export default function HomePage() {
  const [currentPage, setCurrentPage] = useState('home');

  const features = useMemo(() => [
    { icon: Eye, title: 'Expert guidance', subtitle: 'Industry leaders help scale your project' },
    { icon: Star, title: 'Full launch support', subtitle: 'From token creation to marketing' },
    { icon: Code, title: 'Solana native', subtitle: 'Leverage our best tools for effortless launches' }, 
    { icon: Zap, title: 'Whale connections', subtitle: 'Instant traction with top traders and investors' },
  ], []);

  return (
    <main className="min-h-screen pt-20 relative overflow-hidden">
      <BackgroundGradient />
      
      <div className="w-full px-4 md:px-6 lg:pr-16 relative z-10">
        
        {/* xApple Banner */}
        <div className="flex justify-end py-2"> 
          <button onClick={() => setCurrentPage('products')} className="flex items-center gap-2 md:gap-3 bg-white/5 rounded-full pl-3 md:pl-4 pr-2 md:pr-3 py-1.5 md:py-2 border border-white/10 backdrop-blur-sm group hover:bg-white/10 transition-colors">
            <div className="flex items-center gap-1.5 md:gap-2">
              <XAppleIcon size="w-5 h-5 md:w-6 md:h-6" textSize="text-[10px] md:text-xs" /> 
              <div className='text-left'>
                <div className="text-xs md:text-sm font-medium text-white">xApple</div>
                <div className="text-[10px] md:text-xs text-gray-400 hidden sm:block">Meet our latest Product!</div>
              </div>
            </div>
            <ArrowRight className="w-3 h-3 md:w-4 md:h-4 text-gray-400 group-hover:text-white transition-colors group-hover:translate-x-0.5" />
          </button>
        </div>
        
        {/* Hero Section */}
        <div className="flex flex-col justify-start pt-8 md:pt-12 px-4 md:px-8 lg:pl-44"> 
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light leading-tight md:leading-snug lg:leading-tight mb-4 md:mb-6 text-white max-w-4xl">
            Currently, helping people <b>launch</b> on Solana
          </h1>
          <div className="flex items-center flex-wrap gap-x-4 md:gap-x-6 gap-y-2 mb-6 md:mb-8">
            <span className="text-sm md:text-md text-gray-400">(-)  $X Marketcap •</span>
            <span className="text-lg md:text-xl lg:text-2xl font-light text-white">$7,789,567.45</span>
          </div>
          <button
            onClick={() => setCurrentPage('products')}
            className="inline-flex items-center gap-2 text-xs md:text-sm text-gray-400 hover:text-white transition-colors group w-fit bg-white/5 px-3 md:px-4 py-2 rounded-lg border border-white/10"
          >
            View our suite of products
            <ArrowRight className="w-3 h-3 md:w-4 md:h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
        
        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 pt-12 md:pt-16 px-4 md:px-8 lg:p-28 mt-12 md:mt-20 lg:mt-32 pb-20 md:pb-24">
          {features.map((feature, index) => (
            <div key={index} className="flex items-start gap-3">
              <feature.icon className="w-5 h-5 text-gray-400 mt-1 flex-shrink-0" />
              <div>
                <h3 className="text-sm font-medium">
                  <span className="text-white/90">{feature.title}</span> 
                  <span className="text-gray-400 block text-xs mt-1 leading-snug">{feature.subtitle}</span>
                </h3>
              </div>
            </div>
          ))}
        </div>

        {/* Powered by Solana Footer */}
        <div className="fixed bottom-0 left-0 right-0 py-4 text-center">
          <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
            <span>powered by</span>
            <div className="flex items-center gap-1">
              {/* <div className="w-4 h-4 bg-gradient-to-br from-purple-500 to-green-400 rounded"></div> */}
              <span className="font-medium text-gray-400">SOLANA</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
