'use client';

import { ArrowUpRight, Twitter, Send, Globe as GlobeIcon } from 'lucide-react';
import Image from 'next/image';
import BackgroundGradient from '@/components/BackgroundGradient';
import XAppleIcon from '@/components/Shared/xAppleIcon';

export default function SXPage() {
  const products = [
    {
      icon: <XAppleIcon size="w-10 h-10" textSize="text-lg" />,
      name: 'xApple',
      category: 'Launchpad',
      description: 'The coin that thinks faster than you can blink. Ride the wave of machine intelligence and memes.',
      links: [
        { icon: Twitter, href: '#' },
        { icon: Send, href: '#' },
        { icon: GlobeIcon, href: '#' },
      ]
    },
  ];

  return (
    <main className="min-h-screen pt-20 relative overflow-hidden">
      <BackgroundGradient />
      
      <div className="w-full px-4 md:px-5 relative z-10">
        {/* Top Section */}
        <div className="max-w-7xl mx-auto pt-4 md:pt-8">
          {/* Header */}
          <div className="mb-8 md:mb-12">
            <div className="mb-6 rounded-full border border-white/10 bg-gradient-to-r from-white/0 to-white/10 inline-block px-3 md:px-4 py-1.5 md:py-2">
              <p className="text-gray-500 text-xs md:text-sm">$X Token, The Backbone of xCombinator</p>
            </div>
            
            {/* Two Column Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
              {/* Left Column */}
              <div>
                {/* Token Info */}
                <div className="mb-6 md:mb-8 border-b border-white/10 pb-6 md:pb-10">
                  {/* Token Icons - Center on mobile, right on desktop */}
                  <div className="flex justify-center lg:justify-end items-center gap-2 md:gap-3 mb-6 md:mb-8">
                    <div className="w-12 h-12 md:w-16 md:h-16 rounded-full flex items-center justify-center">
                      <Image
                        src="/pico.png"
                        alt="Solana Logo"
                        width={32}
                        height={32}
                        className="w-6 h-6 md:w-8 md:h-8"
                      />
                    </div>
                    <div className="w-12 h-12 md:w-16 md:h-16 rounded-full flex items-center justify-center">
                      <Image
                        src="/solana.png"
                        alt="SPL Logo"
                        width={32}
                        height={32}
                        className="w-6 h-6 md:w-8 md:h-8"
                      />
                    </div>
                  </div>
                  
                  {/* Token Launch Info - Center on mobile, right on desktop */}
                  <p className="text-gray-400 text-xs md:text-sm text-center lg:text-right">
                    <span className="text-white font-medium">$X</span> was launched on <span className="text-white font-medium">DAOs.fun</span> as an <span className="text-white font-medium">SPL-22</span> token on the <span className="text-white font-medium">Solana network</span>
                  </p>
                </div>

                {/* Value Proposition */}
                <div className="mb-8 md:mb-12 border-b border-white/10 pb-6 md:pb-8">
                  <h2 className="text-xl md:text-2xl font-light text-gray-400 leading-relaxed lg:pr-20">
                    With <span className="text-white font-medium">every new project</span>, the xCombinator ecosystem strengthens, and so does the value of $X
                  </h2>
                </div>

                {/* Market Cap Section */}
                <div className="mb-8">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-gray-500 text-xs md:text-sm">$X Marketcap</h3>
                    <span className="text-green-400 text-xs font-medium px-2 py-1 bg-green-400/10 rounded">active</span>
                  </div>
                  <div className="text-3xl md:text-4xl lg:text-5xl font-light text-white mb-6 md:mb-8">$7,789,567.45</div>
                  
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-8 md:gap-12 text-xs md:text-sm">
                    <div>
                      <span className="text-gray-500">Total supply</span>
                      <span className="text-white ml-2">• 1.1 Billion</span>
                    </div>
                    <div>
                      <span className="text-gray-500">Circulating supply</span>
                      <span className="text-white ml-2">• 1.1 Billion</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column - Product Card */}
              <div className='lg:border-l lg:border-b border-white/10 lg:pl-8 pt-6 lg:pt-0'>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-white mb-2">
                  <span className="font-semibold">$X</span> powers
                </h2>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-gray-400 mb-6 md:mb-8">
                  the xCombinator ecosystem
                </h2>
                
                <p className="text-gray-500 text-xs md:text-sm mb-6 md:mb-8">
                  $X isn't just a token—it's ownership in the next era of Solana products
                </p>

                {/* Product Card */}
                <div className="relative">
                  {/* First Image */}
                  <div className="rounded-xl overflow-hidden opacity-60">
                    <Image 
                      src="/first.png" 
                      alt="Transaction details"
                      width={450}
                      height={150}
                      className="w-full h-auto"
                    />
                  </div>
                  
                  {/* Second Image - Overlapping */}
                  <div className="rounded-xl -mt-32 md:-mt-64 lg:-mt-76 ml-8 md:ml-12 lg:ml-16 relative z-10">
                    <Image 
                      src="/first.png" 
                      alt="Buyback mechanism"
                      width={600}
                      height={200}
                      className="w-full h-auto"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Deflationary Mechanism Section */}
          <div className="mb-20 md:mb-32 mt-12 md:mt-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16">
              {/* Left - Images */}
              <div>
                <div className="relative">
                  {/* First Image */}
                  <div className="rounded-xl overflow-hidden opacity-60">
                    <Image 
                      src="/second.png" 
                      alt="Transaction details"
                      width={600}
                      height={200}
                      className="w-full h-auto"
                    />
                  </div>
                  
                  {/* Second Image - Overlapping */}
                  <div className="rounded-xl overflow-hidden -mt-32 md:-mt-64 lg:-mt-84 ml-8 md:ml-12 lg:ml-16 relative z-10">
                    <Image 
                      src="/second.png" 
                      alt="Buyback mechanism"
                      width={600}
                      height={150}
                      className="w-full h-auto"
                    />
                  </div>
                </div>
              </div>

              {/* Right - Heading */}
              <div className="flex items-start justify-center pt-6 md:pt-12 lg:pt-16">
                <h2 className="text-xl md:text-2xl lg:text-4xl font-light text-gray-400 leading-relaxed">
                  xCombinator ensures a <span className="text-white font-semibold">deflationary supply mechanism</span> through constant buybacks
                </h2>
              </div>
            </div>
          </div>
        </div>

        {/* Powered by Solana Footer */}
        <div className="bottom-0 left-0 right-0 py-4 text-center z-20">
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
