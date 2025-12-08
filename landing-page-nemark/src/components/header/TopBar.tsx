import React from 'react';
import {
  SearchOutlined,
  FacebookFilled,
  InstagramOutlined,
  TwitterOutlined,
  DownOutlined,
} from '@ant-design/icons';

const TopBar: React.FC = () => {
  return (
    <div className="hidden lg:block bg-[#efefef] min-h-[2.75rem] relative z-[5]">
      {/* White wedge extending from left - optimized with Tailwind */}
      <div
        className="absolute left-0 top-0 bg-white h-[6.9375rem] z-0"
        style={{
          width: 'calc(50% - 31.25rem)',
          maxWidth: '100%',
        }}
      />
      
      <div className="container mx-auto max-w-[73.125rem]">
        <div className="flex items-center justify-between relative">
          {/* Left: Social Icons */}
          <div className="flex items-center">
           
          </div>

          {/* Center: Empty */}
          <div className="flex-1" />

          {/* Right: Search + Language */}
          <div className="flex items-center gap-4">
            <form
              className="flex items-stretch h-9 bg-white border border-gray-300 rounded overflow-hidden"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="text"
                placeholder="Tìm kiếm..."
                className="px-3 text-sm outline-none border-none bg-transparent min-w-[12.5rem]"
              />
              <button
                type="submit"
                className="w-10 flex items-center justify-center bg-[#267dc1] text-white hover:bg-[#1e5f99] transition-colors"
              >
                <SearchOutlined />
              </button>
            </form>

            <div className="h-6 w-px bg-[#145a8d]" />

            <button className="inline-flex items-center gap-2 text-sm font-bold text-[#145a8d] hover:text-[#267dc1] transition-colors capitalize">
              <span className="text-xs">🇻🇳</span>
              <span>Vietnamese</span>
              <DownOutlined className="text-[10px]" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
