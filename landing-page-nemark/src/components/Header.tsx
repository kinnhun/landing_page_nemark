import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/router';
import { MenuOutlined, SearchOutlined } from '@ant-design/icons';
import { useHeaderSettings } from '../hooks/api';
import { useActiveSection } from '../hooks/useActiveSection';
import { LoadingSpinner } from './shared';
import TopBar from './header/TopBar';
import NavMenu from './header/NavMenu';
import MobileMenu from './header/MobileMenu';
import type { MenuItem } from '../types/header';

const Header: React.FC = () => {
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);

  const { data: settings, isLoading, error } = useHeaderSettings();
  
  const sectionIds = ['hero', 'about', 'services', 'portfolio', 'team', 'contact'];
  const activeSection = useActiveSection(sectionIds);

  // Determine active section including blog route
  const currentActiveSection = router.pathname.startsWith('/blog') ? 'blog' : activeSection;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const channel = new BroadcastChannel('app_settings_channel');
    channel.onmessage = (event) => {
      if (event.data === 'header-updated') {
        // React Query auto-refetch handled by invalidation usually, 
        // or we might need to queryClient.invalidateQueries if this was manual.
        // Assuming original logic was sufficient or this is a trigger.
      }
    };
    return () => channel.close();
  }, []);

  if (isLoading) return <LoadingSpinner size="small" />;
  if (error) {
    console.error('Error loading header settings:', error);
  }

  const menuItems: MenuItem[] = settings?.menu?.items ?? [
    { id: 'hero', label: 'Trang Chủ', link: '#hero', enabled: true },
    { id: 'about', label: 'Giới Thiệu', link: '#about', enabled: true },
    { id: 'services', label: 'Dịch Vụ', link: '#services', enabled: true },
    { id: 'portfolio', label: 'Dự Án', link: '#portfolio', enabled: true },
    { id: 'team', label: 'Đội Ngũ', link: '#team', enabled: true },
    { id: 'blog', label: 'Tin Tức', link: '/blog', enabled: true },
  ];

  const navLinks = menuItems.filter((i) => i.enabled !== false);

  const logoSrc: string =
    scrolled && settings?.logo?.scrolledUrl
      ? settings.logo!.scrolledUrl!
      : settings?.logo?.url ?? '/favicon.ico';

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-[999] transition-all duration-500 ${
          scrolled ? 'stuck' : ''
        }`}
      >
      <div className="relative">
        <TopBar />

        {/* MAIN HEADER */}
        <div className="relative z-10 h-[4.1875rem]">
          <div className="container mx-auto px-4 h-full">
            <div className="flex items-center h-full relative">
              {/* White wedge background - Desktop only */}
              <div
                className="hidden lg:block absolute bg-white"
                style={{
                  width: '15rem',
                  height: '6.9375rem',
                  left: '1rem',
                  top: '-2.75rem',
                  clipPath: 'polygon(0 0, 85% 0, 50% 100%, 0% 100%)',
                  zIndex: 0,
                }}
              />
              {/* Gray triangle - Desktop only */}
              <div
                className="hidden lg:block absolute bg-[#efefef]"
                style={{
                  width: '3.75rem',
                  height: '1.875rem',
                  left: '10.6875rem',
                  top: '-2.75rem',
                  clipPath: 'polygon(50% 100%, 0 0, 100% 0)',
                  zIndex: 0,
                }}
              />

              {/* Logo - Vertically centered, left aligned */}
              <div className="relative z-20 w-[11.25rem] flex items-center justify-start" style={{ height: '6.9375rem', marginTop: '-2.75rem' }}>
                <Link href="/" className="block">
                  <Image
                    src={logoSrc}
                    alt="logo"
                    width={settings?.logo?.width ?? 160}
                    height={settings?.logo?.height ?? 48}
                    className="max-h-[3.75rem] w-auto transition-all duration-300 ml-12"
                    style={{ objectFit: 'contain' }}
                    priority
                  />
                </Link>
              </div>

              {/* Spacer between logo and menu */}
              <div className="hidden lg:block w-8" />

              {/* Mobile Menu Button - Left */}
              <div className="lg:hidden flex items-center">
                <button
                  type="button"
                  className="flex items-center justify-center w-9 h-9 border border-white rounded-full text-white"
                  aria-label="Menu"
                  onClick={() => setMobileMenuOpen(true)}
                >
                  <MenuOutlined />
                </button>
              </div>

              {/* Desktop Navigation */}
              <NavMenu
                items={navLinks}
                activeSection={currentActiveSection}
                hovered={hovered}
                setHovered={setHovered}
                settings={settings}
              />

              {/* Mobile Search Button - Right */}
              <div className="lg:hidden flex items-center ml-auto">
                <button
                  type="button"
                  aria-label="Search"
                  className="w-9 h-9 flex items-center justify-center text-white"
                >
                  <SearchOutlined />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Blue Background with Orange Border */}
        <div
          className="absolute left-0 right-0 top-[2.75rem] h-[4.1875rem] z-[1] pointer-events-none"
          style={{
            backgroundColor: '#267dc1',
            borderBottom: '3px solid #faa73f',
          }}
        />
      </div>

      <MobileMenu
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        items={navLinks}
        activeSection={currentActiveSection}
        settings={settings}
      />

      <style jsx>{`
        @media (max-width: 1023px) {
          header {
            background-color: #267dc1;
            border-bottom: 3px solid #faa73f;
          }
        }
        .stuck {
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
        }
      `}</style>
      {/* Fixed Blog button (global) */}
      <Link href="/blog" className="fixed z-[1100] bottom-6 right-6 bg-blue-600 text-white px-4 py-2 rounded-full shadow-lg hover:bg-blue-700 flex items-center gap-2">
        Blog
      </Link>
      </header>
    </>
  );
};

export default Header;
