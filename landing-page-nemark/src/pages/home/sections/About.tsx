import React, { useState } from 'react';
import { Modal } from 'antd';
import { Reveal } from '@/components/Reveal';
import { FeatureCard, Text, LoadingSpinner } from '@/components/shared';
import { useAboutSettings } from '@/hooks/api';
import Image from 'next/image';

const About = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { data: settings, isLoading, error } = useAboutSettings();

  if (isLoading) {
    return (
      <section id="about" className="py-16 bg-white scroll-mt-20">
        <div className="container mx-auto px-4">
          <LoadingSpinner />
        </div>
      </section>
    );
  }

  if (error) {
    console.error('Error loading about:', error);
    return null;
  }

  if (!settings) return null;

  return (
    <section id="about" className="py-16 bg-white text-gray-600 scroll-mt-20">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Hình ảnh + Video */}
          <div className="lg:w-1/2 relative flex items-center lg:order-last">
            <Reveal direction="left" width="100%">
              <div className="relative">
                <Image
                  src={settings.image}
                  alt="About Image"
                  width={800}
                  height={600}
                  className="w-full h-auto block rounded shadow-lg"
                />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className="relative inline-flex rounded-full h-24 w-24 bg-linear-to-r from-blue-600 to-teal-500 items-center justify-center hover:scale-110 transition-transform duration-300 cursor-pointer shadow-xl"
                  >
                    <span className="w-0 h-0 border-t-10 border-t-transparent border-b-10 border-b-transparent border-l-15 border-l-white ml-1"></span>
                  </button>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Nội dung giới thiệu */}
          <div className="lg:w-1/2">
            <Reveal direction="right">
              <Text variant="h2" weight="bold" className="mb-4">
                {settings.title}
              </Text>
              <Text variant="body" className="mb-6 text-lg leading-relaxed">
                {settings.description}
              </Text>

              <ul className="list-none p-0 m-0">
                {settings.features.map((feature, index) => (
                  <li key={index}>
                    <FeatureCard
                      icon={feature.icon}
                      title={feature.title}
                      description={feature.description}
                      iconPosition="left"
                    />
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>

      <Modal
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={null}
        width={800}
        centered
        destroyOnClose
        bodyStyle={{ padding: 0, height: '450px' }}
      >
        <iframe
          width="100%"
          height="100%"
          src={settings.videoUrl}
          title="YouTube video player"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </Modal>
    </section>
  );
};

export default About;
