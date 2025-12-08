import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion';
import { Carousel } from 'antd';
import { getBannerSettings } from '../../../services/bannerApi';
import type { BannerSettings } from '../../../types/banner';

const HomeBanner = () => {
  const [settings, setSettings] = useState<BannerSettings | null>(null);

  useEffect(() => {
    getBannerSettings().then(data => {
      if (data) setSettings(data);
    });
  }, []);

  // Listen for updates broadcast from admin settings page
  useEffect(() => {
    const handler = (e: Event) => {
      try {
        const ce = e as CustomEvent<BannerSettings>;
        if (ce?.detail) setSettings(ce.detail);
      } catch (err) {
        // ignore
      }
    };

    window.addEventListener('bannerSettingsUpdated', handler as EventListener);

    // Listen for cross-tab updates
    const channel = new BroadcastChannel('app_settings_channel');
    channel.onmessage = (event) => {
      if (event.data === 'banner-updated') {
        getBannerSettings().then(data => {
          if (data) setSettings(data);
        });
      }
    };

    return () => {
      window.removeEventListener('bannerSettingsUpdated', handler as EventListener);
      channel.close();
    };
  }, []);

  if (!settings) return null; // Or a loading skeleton

  return (
    <section id="hero" className="relative w-full text-white overflow-hidden p-0">
      {settings.slides && settings.slides.length > 0 ? (
        <Carousel 
          autoplay 
          autoplaySpeed={5000} 
          className="home-banner-slider"
          draggable
          arrows
          infinite
        >
          {settings.slides.map((slide) => (
            <div key={slide.id} className="relative w-full min-h-screen">
              {/* Background Image */}
              <div
                className="absolute inset-0 w-full h-full z-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${slide.backgroundImage || settings.backgroundImage})` }}
              />
              
              {/* Overlay (Global settings applied to each slide) */}
              {settings.overlay.enabled && (
                <div 
                  className="absolute inset-0 z-10"
                  style={{
                    background: `linear-gradient(to right, ${settings.overlay.fromColor}, ${settings.overlay.toColor})`,
                    opacity: settings.overlay.opacity
                  }}
                />
              )}

              {/* Content */}
              <div className="container mx-auto px-4 relative z-20 text-center h-screen flex flex-col justify-center items-center">
                <div className="lg:w-3/4">
                  <motion.h2 
                    // Remount animation on slide change might require unique key or mode='wait'
                    // For simple carousel, we keep it simple or use a key based on slide.id
                    key={`title-${slide.id}`}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-5xl font-bold mb-4"
                    style={{ color: slide.titleColor || '#ffffff' }}
                  >
                    {slide.title}
                  </motion.h2>
                  <motion.p 
                    key={`desc-${slide.id}`}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="text-2xl mb-8"
                    style={{ color: slide.descriptionColor || '#f3f4f6' }}
                  >
                    {slide.description}
                  </motion.p>
                  
                  {slide.cta?.visible && (
                    <motion.div
                      key={`cta-${slide.id}`}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, delay: 0.6 }}
                    >
                      <a
                        href={slide.cta.link}
                        className="glow-outline inline-block px-10 py-3 border-2 border-white text-white text-base font-medium tracking-wider rounded-full hover:bg-white hover:text-blue-600 transition-all duration-300 shadow-lg"
                      >
                        {slide.cta.label}
                      </a>
                    </motion.div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </Carousel>
      ) : (
        // Fallback for empty state or loading (though we check !settings above)
        <div className="min-h-screen bg-gray-900 flex items-center justify-center">
          <p>No banner slides configured.</p>
        </div>
      )}
      
      <style>{`
        .home-banner-slider .slick-prev,
        .home-banner-slider .slick-next {
          font-size: 20px;
          color: white;
          z-index: 50;
          width: 50px;
          height: 50px;
          display: flex !important;
          align-items: center;
          justify-content: center;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 50%;
          backdrop-filter: blur(4px);
          transition: all 0.3s ease;
        }
        .home-banner-slider .slick-prev:hover,
        .home-banner-slider .slick-next:hover {
          background: rgba(255, 255, 255, 0.3);
          color: white;
        }
        .home-banner-slider .slick-prev {
          left: 20px;
        }
        .home-banner-slider .slick-next {
          right: 20px;
        }
        .home-banner-slider .slick-dots {
          bottom: 30px;
        }
        .home-banner-slider .slick-dots li button {
          height: 4px;
          background: white;
          opacity: 0.5;
          border-radius: 2px;
        }
        .home-banner-slider .slick-dots li.slick-active button {
          opacity: 1;
          width: 30px;
        }
      `}</style>
    </section>
  )
}

export default HomeBanner
