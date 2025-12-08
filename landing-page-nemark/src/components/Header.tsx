import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Drawer, Dropdown, Space } from 'antd';
import {
  MenuOutlined,
  DownOutlined,
  SearchOutlined,
  FacebookFilled,
  InstagramOutlined,
  TwitterOutlined,
} from '@ant-design/icons';
import type { MenuProps } from 'antd';
import type { MenuItem } from '../types/header';
import { useHeaderSettings } from '../hooks/api';
import { LoadingSpinner } from './shared';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [hovered, setHovered] = useState<string | null>(null);

  const { data: settings, isLoading, error } = useHeaderSettings();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);

      const sections = ['hero', 'about', 'services', 'portfolio', 'team', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveSection(section);
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const channel = new BroadcastChannel('app_settings_channel');
    channel.onmessage = (event) => {
      if (event.data === 'header-updated') {
        // React Query tự refetch
      }
    };
    return () => channel.close();
  }, []);

  if (isLoading) return <LoadingSpinner size="small" />;

  if (error) {
    console.error('Error loading header settings:', error);
  }

  const menuItemsFromSettings: MenuItem[] = settings?.menu?.items ?? [
    { id: 'hero', label: 'Trang Chủ', link: '#hero', enabled: true },
    { id: 'about', label: 'Giới Thiệu', link: '#about', enabled: true },
    { id: 'services', label: 'Dịch Vụ', link: '#services', enabled: true },
    { id: 'portfolio', label: 'Dự Án', link: '#portfolio', enabled: true },
    { id: 'team', label: 'Đội Ngũ', link: '#team', enabled: true },
  ];

  const navLinks = menuItemsFromSettings.filter((i) => i.enabled !== false);

  const dropdownItemsFor = (children: MenuItem[] | undefined): MenuProps['items'] => {
    if (!children || !children.length) return [];
    return children.map((c: MenuItem) => ({
      key: c.id,
      label: <a href={c.link || '#'}>{c.label}</a>,
      children: c.children ? dropdownItemsFor(c.children) : undefined,
    }));
  };

  // màu giống theme gốc
  const defaultTextColor = settings?.text?.defaultColor ?? '#ffffff';
  const hoverColor = settings?.text?.hoverColor ?? '#faab47';
  const activeColor = settings?.text?.activeColor ?? '#faab47';

  const logoSrc: string =
    scrolled && settings?.logo?.scrolledUrl
      ? settings.logo!.scrolledUrl!
      : settings?.logo?.url ?? '/favicon.ico';

  const bgVariant = scrolled ? settings?.background?.scrolled : settings?.background?.initial;
  const boxShadow = bgVariant?.shadow ? '0 1px 8px rgba(0,0,0,0.08)' : undefined;

  return (
    <header
      id="header"
      className={`header fixed top-0 left-0 w-full transition-all duration-500 ${
        scrolled ? 'stuck show-on-scroll' : ''
      }`}
      style={{
        padding: settings?.size?.padding ?? undefined,
        boxShadow,
      }}
    >
      <div className="header-wrapper relative">
        {/* TOP BAR DESKTOP – giống Unicons: social bên trái, search + language bên phải */}
        <div
          id="top-bar"
          className="header-top hide-for-medium flex-has-center hidden lg:block"
        >
          <div className="flex-row container mx-auto">
            {/* left: social icons */}
            <div className="flex-col hide-for-medium flex-left">
              <ul className="nav nav-left nav-small nav-">
                <li className="html header-social-icons ml-0">
                  <div className="social-icons follow-icons flex items-center gap-3">
                    <a
                      href="#"
                      aria-label="Facebook"
                      className="icon plain facebook tooltip"
                    >
                      <FacebookFilled />
                    </a>
                    <a
                      href="#"
                      aria-label="Instagram"
                      className="icon plain instagram tooltip"
                    >
                      <InstagramOutlined />
                    </a>
                    <a
                      href="#"
                      aria-label="Twitter"
                      className="icon plain twitter tooltip"
                    >
                      <TwitterOutlined />
                    </a>
                  </div>
                </li>
              </ul>
            </div>

            {/* center (trống) */}
            <div className="flex-col hide-for-medium flex-center flex-grow">
              <ul className="nav nav-center nav-small nav-" />
            </div>

            {/* right: search + language */}
            <div className="flex-col hide-for-medium flex-right">
              <ul className="nav top-bar-nav nav-right nav-small nav- flex items-center gap-4">
                <li className="header-search-form search-form html relative has-icon">
                  <div className="header-search-form-wrapper">
                    <form
                      className="flex items-stretch h-9 bg-white border border-gray-300 rounded"
                      onSubmit={(e) => e.preventDefault()}
                    >
                      <input
                        type="text"
                        placeholder="Tìm kiếm..."
                        className="px-3 text-sm outline-none border-none bg-transparent"
                      />
                      <button
                        type="submit"
                        className="w-10 flex items-center justify-center bg-[#267dc1] text-white hover:bg-[#1e5f99] transition-colors"
                      >
                        <SearchOutlined />
                      </button>
                    </form>
                  </div>
                </li>

                <li className="header-divider h-6" />

                <li className="html custom html_topbar_right">
                  <button className="inline-flex items-center gap-2 text-sm font-semibold text-[#145a8d] hover:text-[#267dc1] transition-colors">
                    <span className="inline-flex items-center justify-center">
                      <span className="text-[12px] leading-none">🇻🇳</span>
                    </span>
                    <span>Vietnamese</span>
                    <DownOutlined className="text-[10px] text-gray-500" />
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* MAIN HEADER: logo + thanh menu nằm trên nền xanh, logo có khối trắng vát chéo */}
        <div id="masthead" className="header-main hide-for-sticky">
          <div className="header-inner flex-row container mx-auto logo-left medium-logo-center">
            {/* Logo + nêm trắng (CSS xử lý qua #logo::before/::after) */}
            <div id="logo" className="flex-col logo">
              <Link href="/" className="block relative" rel="home">
                <Image
                  src={logoSrc}
                  alt="logo"
                  width={settings?.logo?.width ?? 160}
                  height={settings?.logo?.height ?? 48}
                  className="header_logo header-logo"
                  style={{ objectFit: 'contain' }}
                />
              </Link>
            </div>

            {/* MOBILE: icon menu bên trái */}
            <div className="flex-col show-for-medium flex-left">
              <ul className="mobile-nav nav nav-left">
                <li className="nav-icon has-icon">
                  <button
                    type="button"
                    className="header-button icon button round is-outline is-small flex items-center justify-center w-9 h-9 border border-white rounded-full text-white"
                    aria-label="Menu"
                    onClick={() => setMobileMenuOpen(true)}
                  >
                    <MenuOutlined />
                  </button>
                </li>
              </ul>
            </div>

            {/* DESKTOP NAV – chạy trên nền xanh, có vạch chéo trắng giữa các item */}
            <div className="flex-col hide-for-medium flex-left flex-grow">
              <ul className="header-nav header-nav-main nav nav-left nav-size-xsmall nav-spacing-xsmall nav-uppercase flex">
                {navLinks.map((link: MenuItem) => {
                  const isActive = activeSection === link.id;
                  const color =
                    isActive || hovered === link.id
                      ? isActive
                        ? activeColor
                        : hoverColor
                      : defaultTextColor;

                  return (
                    <li
                      key={link.id}
                      className={`menu-item menu-item-design-default ${
                        isActive ? 'active' : ''
                      }`}
                    >
                      {link.children && link.children.length ? (
                        <Dropdown
                          menu={{ items: dropdownItemsFor(link.children) }}
                          trigger={['hover']}
                        >
                          <a
                            onClick={(e) => e.preventDefault()}
                            className="nav-top-link cursor-pointer flex items-center gap-1"
                            style={{ color }}
                          >
                            <Space size={4}>
                              {link.label}
                              <DownOutlined className="text-[10px]" />
                            </Space>
                          </a>
                        </Dropdown>
                      ) : (
                        <a
                          href={link.link || '#'}
                          className="nav-top-link"
                          onMouseEnter={() => setHovered(link.id)}
                          onMouseLeave={() => setHovered(null)}
                          style={{ color }}
                        >
                          {link.label}
                        </a>
                      )}
                    </li>
                  );
                })}

                {/* CTA Liên hệ giống item menu cuối */}
                <li
                  className={`menu-item menu-item-design-default ${
                    activeSection === 'contact' ? 'active' : ''
                  }`}
                >
                  <a
                    href={settings?.cta?.link ?? '#contact'}
                    className="nav-top-link"
                    style={{
                      color:
                        activeSection === 'contact'
                          ? activeColor
                          : defaultTextColor,
                    }}
                  >
                    {settings?.cta?.label ?? 'Liên Hệ'}
                  </a>
                </li>
              </ul>
            </div>

            {/* Cột phải desktop (trống như theme gốc) */}
            <div className="flex-col hide-for-medium flex-right">
              <ul className="header-nav header-nav-main nav nav-right nav-size-xsmall nav-spacing-xsmall nav-uppercase" />
            </div>

            {/* MOBILE: icon search bên phải */}
            <div className="flex-col show-for-medium flex-right">
              <ul className="mobile-nav nav nav-right">
                <li className="header-search header-search-dropdown has-icon">
                  <button
                    type="button"
                    aria-label="Search"
                    className="is-small w-9 h-9 flex items-center justify-center text-white"
                  >
                    <SearchOutlined />
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Nền xanh + viền cam phía sau header-main (giống .header-bg-color) */}
        <div className="header-bg-container">
          <div className="header-bg-image" />
          <div className="header-bg-color" />
        </div>
      </div>

      {/* MOBILE DRAWER MENU (AntD) */}
      <Drawer
        title={
          <span
            style={{
              color: settings?.text?.defaultColor ?? '#0ea5a3',
              fontWeight: 700,
              fontSize: 18,
            }}
          >
            NEMARK
          </span>
        }
        placement="right"
        onClose={() => setMobileMenuOpen(false)}
        open={mobileMenuOpen}
        bodyStyle={{ background: settings?.mobile?.drawerBg ?? '#fff' }}
      >
        <ul className="flex flex-col gap-4 list-none p-0 m-0">
          {navLinks.map((link: MenuItem) => (
            <li key={link.id}>
              <a
                href={link.link || '#'}
                style={{
                  color:
                    activeSection === link.id
                      ? activeColor
                      : settings?.mobile?.textColor ?? '#111827',
                }}
                className="text-lg font-medium block transition-all duration-300"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={settings?.cta?.link ?? '#contact'}
              style={{
                color:
                  activeSection === 'contact'
                    ? activeColor
                    : settings?.mobile?.textColor ?? '#111827',
              }}
              className="text-lg font-medium block transition-all duration-300"
              onClick={() => setMobileMenuOpen(false)}
            >
              {settings?.cta?.label ?? 'Liên Hệ'}
            </a>
          </li>
        </ul>
      </Drawer>
    </header>
  );
};

export default Header;

