'use client';

import { ArrowUpRight, Twitter, Send, Globe } from 'lucide-react';
import XAppleIcon from '@/components/Shared/xAppleIcon';
import BackgroundGradient from '@/components/BackgroundGradient';

export default function AmbassadorsPage() {
  const products = [
    {
      icon: <XAppleIcon size="w-10 h-10" textSize="text-lg" />,
      name: 'xApple',
      category: 'Launchpad',
      description: 'xApple—fair launches, real liquidity, and rewards that put traders first.',
      links: [
        { icon: Twitter, href: '#' },
        { icon: Send, href: '#' },
        { icon: Globe, href: '#' },
      ]
    },
    // Add more products as needed
  ];

  return (
    <main className="min-h-screen pt-20 relative overflow-hidden">
      <BackgroundGradient />
      
      <div className="w-full px-6 relative z-10">
        {/* Header Section */}
        <div className="pt-8 pl-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 flex items-center justify-center">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-gray-400">
                <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h1 className="text-3xl font-normal text-white">
              Products under <span className="font-semibold">xCombinator</span>
            </h1>
          </div>
          <p className="text-gray-400 text-sm ml-11">
            xCombinator serves as an <span className="text-white font-medium">umbrella organization</span> for our suite of products
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-12 px-6 pb-32">
          {products.map((product, index) => (
            <div 
              key={index} 
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 group relative"
            >
              {/* Arrow Icon */}
              <div className="absolute top-6 right-6">
                <ArrowUpRight className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
              </div>

              {/* Product Icon */}
              <div className="mb-4">
                {product.icon}
              </div>

              {/* Product Name & Category */}
              <div className="mb-3">
                <h3 className="text-xl font-semibold text-white mb-1">
                  {product.name} <span className="text-gray-500 font-light text-sm">• {product.category}</span>
                </h3>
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

        {/* Powered by Solana Footer */}
        <div className="fixed bottom-0 left-0 right-0 py-4 text-center z-20">
          <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
            <span>powered by</span>
            <div className="flex items-center gap-1">
              {/* <div className="w-3 h-3">
                <svg viewBox="0 0 24 24" fill="none" className="w-full h-full">
                  <rect width="24" height="24" rx="4" fill="url(#solana-gradient)"/>
                  <defs>
                    <linearGradient id="solana-gradient" x1="0" y1="0" x2="24" y2="24">
                      <stop offset="0%" stopColor="#9945FF"/>
                      <stop offset="100%" stopColor="#14F195"/>
                    </linearGradient>
                  </defs>
                </svg>
              </div> */}
              <span className="font-medium text-gray-400">SOLANA</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
