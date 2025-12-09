import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { Dropdown, Space } from 'antd';
import { DownOutlined } from '@ant-design/icons';
import type { MenuProps } from 'antd';
import type { MenuItem } from '../../types/header';

interface NavMenuProps {
  items: MenuItem[];
  activeSection: string;
  hovered: string | null;
  setHovered: (id: string | null) => void;
  settings: any;
}

const NavMenu: React.FC<NavMenuProps> = ({
  items,
  activeSection,
  hovered,
  setHovered,
  settings,
}) => {
  const router = useRouter();
  const defaultTextColor = settings?.text?.defaultColor ?? '#ffffff';
  const hoverColor = settings?.text?.hoverColor ?? '#faab47';
  const activeColor = settings?.text?.activeColor ?? '#faab47';

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, link: string) => {
    // If link starts with # and we're on blog page, navigate to home first
    if (link.startsWith('#') && router.pathname.startsWith('/blog')) {
      e.preventDefault();
      router.push(`/${link}`);
    }
    // Otherwise let the default behavior handle it
  };

  const dropdownItemsFor = (children: MenuItem[] | undefined): MenuProps['items'] => {
    if (!children || !children.length) return [];
    return children.map((c: MenuItem) => ({
      key: c.id,
      label: <a href={c.link || '#'}>{c.label}</a>,
      children: c.children ? dropdownItemsFor(c.children) : undefined,
    }));
  };

  return (
    <nav className="hidden lg:flex flex-1 items-center">
      <ul className="flex items-stretch m-0 p-0 list-none">
        {items.map((link: MenuItem, index) => {
          const isActive = activeSection === link.id;
          const color =
            isActive || hovered === link.id
              ? isActive
                ? activeColor
                : hoverColor
              : defaultTextColor;

          return (
            <li key={link.id} className="relative">
              {/* Diagonal separator - not on first item */}
              {index > 0 && (
                <div
                  className="absolute left-0 top-0 w-px h-full border-r border-white/30"
                  style={{ transform: 'rotate(25deg)' }}
                />
              )}

              {link.children && link.children.length ? (
                <Dropdown
                  menu={{ items: dropdownItemsFor(link.children) }}
                  trigger={['hover']}
                >
                  <a
                    onClick={(e) => e.preventDefault()}
                    className="cursor-pointer flex items-center gap-1 px-[1.125rem] h-[4.1875rem] text-sm font-semibold uppercase no-underline transition-colors whitespace-nowrap"
                    style={{ color, lineHeight: '4.1875rem' }}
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
                  className="block px-[1.125rem] h-[4.1875rem] text-sm font-semibold uppercase no-underline transition-colors whitespace-nowrap"
                  style={{ color, lineHeight: '4.1875rem' }}
                  onMouseEnter={() => setHovered(link.id)}
                  onMouseLeave={() => setHovered(null)}
                  onClick={(e) => handleNavClick(e, link.link || '#')}
                >
                  {link.label}
                </a>
              )}
            </li>
          );
        })}

        <li className="relative">
          <div
            className="absolute left-0 top-0 w-px h-full border-r border-white/30"
            style={{ transform: 'rotate(25deg)' }}
          />
          <a
            href={settings?.cta?.link ?? '#contact'}
            className="block px-[1.125rem] h-[4.1875rem] text-sm font-semibold uppercase no-underline transition-colors whitespace-nowrap"
            style={{
              color: activeSection === 'contact' ? activeColor : defaultTextColor,
              lineHeight: '4.1875rem',
            }}
            onClick={(e) => handleNavClick(e, settings?.cta?.link ?? '#contact')}
          >
            {settings?.cta?.label ?? 'Liên Hệ'}
          </a>
        </li>
      </ul>
    </nav>
  );
};

export default NavMenu;
