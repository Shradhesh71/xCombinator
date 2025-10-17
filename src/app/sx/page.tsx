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
      
      <div className="w-full px-6 relative z-10">
        {/* Top Section */}
        <div className="max-w-7xl mx-auto pt-8">
          {/* Header */}
          <div className="mb-12">
            <p className="text-gray-500 text-sm mb-6">$X Token, The Backbone of xCombinator</p>
            
            {/* Two Column Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Left Column */}
              <div>
                {/* Token Info */}
                <div className="mb-8">
                  {/* Token Icons - Centered */}
                <div className="flex justify-end items-center mb-8">
                    <div className="w-16 h-16 rounded-full flex items-center justify-center">
                        <Image
                            src="/pico.png"
                            alt="Solana Logo"
                            width={32}
                            height={32}
                            className="w-8 h-8"
                        />
                    </div>
                    <div className="w-16 h-16 rounded-full flex items-center justify-center">
                        <Image
                            src="/solana.png"
                            alt="SPL Logo"
                            width={32}
                            height={32}
                            className="w-8 h-8"
                        />
                    </div>
                </div>
                  
                  {/* Token Launch Info - Centered */}
                  <p className="text-gray-400 text-sm text-center max-w-xl mx-auto">
                    <span className="text-white font-medium">$X</span> was launched on <span className="text-white font-medium">DAOs.fun</span> as an <span className="text-white font-medium">SPL-22</span> token on the <span className="text-white font-medium">Solana network</span>
                  </p>
                </div>

                {/* Value Proposition */}
                <div className="mb-8">
                  <h2 className="text-2xl text-gray-300 leading-relaxed mb-6">
                    With <span className="text-white font-medium">every new project</span>, the xCombinator ecosystem strengthens, and so does the value of <span className="text-white font-medium">$X</span>
                  </h2>
                </div>

                {/* Market Cap Section */}
                <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 mb-8">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-gray-400 text-sm">$X Marketcap</h3>
                    <span className="text-green-400 text-xs font-medium px-2 py-1 bg-green-400/10 rounded">active</span>
                  </div>
                  <div className="text-4xl font-light text-white mb-6">$7,789,567.45</div>
                  
                  <div className="flex items-center justify-between text-sm">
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
              <div>
                <h2 className="text-4xl font-light text-white mb-2">
                  <span className="font-semibold">$X</span> powers
                </h2>
                <h2 className="text-4xl font-light text-gray-400 mb-8">
                  the xCombinator ecosystem
                </h2>
                
                <p className="text-gray-500 text-sm mb-8">
                  $X isn't just a token—it's ownership in the next era of Solana products
                </p>

                {/* Product Card */}
                {products.map((product, index) => (
                  <div 
                    key={index} 
                    className="bg-gradient-to-br from-white/[0.07] to-white/[0.02] backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:from-white/[0.12] hover:to-white/[0.05] transition-all duration-300 group relative"
                  >
                    {/* Arrow Icon */}
                    <div className="absolute top-6 right-6">
                      <ArrowUpRight className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                    </div>

                    {/* Product Icon & Name */}
                    <div className="flex items-center gap-3 mb-4">
                      {product.icon}
                      <div>
                        <h3 className="text-xl font-semibold text-white">
                          {product.name} <span className="text-gray-500 font-light text-sm">• {product.category}</span>
                        </h3>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                      {product.description}
                    </p>

                    {/* Social Links */}
                    <div className="flex items-center gap-3">
                      {product.links.map((link, linkIndex) => (
                        <a
                          key={linkIndex}
                          href={link.href}
                          className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-white/20 transition-all"
                        >
                          <link.icon className="w-4 h-4 text-gray-400" />
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Deflationary Mechanism Section */}
          <div className="mt-20 mb-32">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              {/* Left - Buyback List & Tweet */}
              <div>
                {/* Buyback Mechanisms */}
                <div className="space-y-3 mb-6">
                  <div className="flex items-start gap-3 text-gray-400 text-sm">
                    <span className="text-green-400">-</span>
                    <div>
                      <span className="text-white">Buyback 16M</span> <span className="text-green-400">$X</span> <span className="text-white">tokens</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 text-gray-400 text-sm ml-4">
                    <div>
                      -Add liquidity to <span className="text-green-400">$X</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex items-start gap-3 text-gray-400 text-sm">
                    <span className="text-green-400">-</span>
                    <div>
                      <span className="text-white">Buyback 16M</span> <span className="text-green-400">$X</span> <span className="text-white">tokens</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 text-gray-400 text-sm ml-4">
                    <div>
                      -Add liquidity to <span className="text-green-400">$X</span>
                    </div>
                  </div>
                </div>

                <p className="text-gray-400 text-sm mb-4">
                  The recurring buyback boosts <span className="text-green-400">$X</span> liquidity and creates a stronger floor.
                </p>
                
                <p className="text-gray-400 text-sm mb-8">
                  More projects = More <span className="text-green-400">$X</span> buybacks + Deeper liquidity
                </p>

                {/* Images - Stacked with overlap */}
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
                  <div className=" rounded-xl overflow-hidden -mt-84 ml-16 relative z-10">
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
              <div className="flex items-start justify-center pt-20">
                <h2 className="text-4xl lg:text-5xl font-light text-gray-400 leading-relaxed">
                  xCombinator ensures a <span className="text-white font-semibold">deflationary supply mechanism</span> through constant buybacks
                </h2>
              </div>
            </div>
          </div>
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
