import React from 'react';
import { Drawer } from 'antd';
import { useRouter } from 'next/router';
import type { MenuItem } from '../../types/header';

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  items: MenuItem[];
  activeSection: string;
  settings: any;
}

const MobileMenu: React.FC<MobileMenuProps> = ({
  open,
  onClose,
  items,
  activeSection,
  settings,
}) => {
  const router = useRouter();
  const activeColor = settings?.text?.activeColor ?? '#faab47';
  const defaultTextColor = settings?.mobile?.textColor ?? '#111827';

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, link: string) => {
    // If link starts with # and we're on blog page, navigate to home first
    if (link.startsWith('#') && router.pathname.startsWith('/blog')) {
      e.preventDefault();
      router.push(`/${link}`);
      onClose();
    } else {
      onClose();
    }
  };

  return (
    <Drawer
      title={
        <span className="text-[#0ea5a3] font-bold text-lg">
          NEMARK
        </span>
      }
      placement="right"
      onClose={onClose}
      open={open}
      bodyStyle={{ background: settings?.mobile?.drawerBg ?? '#fff' }}
    >
      <ul className="flex flex-col gap-4 list-none p-0 m-0">
        {items.map((link: MenuItem) => (
          <li key={link.id}>
            <a
              href={link.link || '#'}
              style={{
                color: activeSection === link.id ? activeColor : defaultTextColor,
              }}
              className="text-lg font-medium block transition-all duration-300 no-underline hover:opacity-80"
              onClick={(e) => handleNavClick(e, link.link || '#')}
            >
              {link.label}
            </a>
          </li>
        ))}
        <li>
          <a
            href={settings?.cta?.link ?? '#contact'}
            style={{
              color: activeSection === 'contact' ? activeColor : defaultTextColor,
            }}
            className="text-lg font-medium block transition-all duration-300 no-underline hover:opacity-80"
            onClick={(e) => handleNavClick(e, settings?.cta?.link ?? '#contact')}
          >
            {settings?.cta?.label ?? 'Liên Hệ'}
          </a>
        </li>
      </ul>
    </Drawer>
  );
};

export default MobileMenu;
