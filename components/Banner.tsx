'use client';

import React from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import MuxPlayer from '@mux/mux-player-react';
import Image from 'next/image'; // 1. 引入 Image 元件

export default function Banner() {
  const [emblaRef] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 5000, stopOnInteraction: false })
  ]);

  return (
    <div className="relative h-screen w-full overflow-hidden" ref={emblaRef}>
      <div className="flex h-full">
        
        {/* Slide 1: Image (已更換為 Next/Image) */}
      <div className="flex-[0_0_100%] h-full relative">
        <Image 
          src="https://cdn.shopify.com/s/files/1/0773/9703/3138/files/flat2.png?v=1779364319" 
          alt="Banner Image" 
          fill
          priority            // 保持優先載入
          loading="eager"     // 加入這行：強制立即載入，不進行懶加載
          className="object-cover" 
        />
      </div>
        
        {/* Slide 2: Mux Video */}
        <div className="flex-[0_0_100%] h-full relative">
          <MuxPlayer
            playbackId="VL7XcmpsjFjqunhsmU01caDwq01HW02YgGfXAyGiiiA8gE"
            autoPlay="muted"
            loop={true}
            muted={true}
            playsInline={true}
            className="w-full h-full object-cover"
          />
        </div>

      </div>
    </div>
  );
}