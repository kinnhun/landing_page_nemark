import React, { useState, useEffect } from 'react';
import { Image as AntImage } from 'antd';
import { StaggerContainer, StaggerItem } from '@/components/Reveal';
import { SectionHeader, PortfolioCard, FilterButtons, Button, Grid, LoadingSpinner, Text } from '@/components/shared';
import { usePortfolioSettings } from '@/hooks/api';
import type { PortfolioCategory } from '@/types/portfolio';

const Portfolio = () => {
  const [filter, setFilter] = useState('*');
  const [previewImage, setPreviewImage] = useState('');
  const [displayedRows, setDisplayedRows] = useState(3);
  const { data: settings, isLoading } = usePortfolioSettings();

  // Reset displayed rows when filter changes
  useEffect(() => {
    setDisplayedRows(3);
  }, [filter]);

  if (isLoading) {
    return (
      <section id="portfolio" className="py-16 bg-white scroll-mt-20">
        <div className="container mx-auto px-4">
          <LoadingSpinner />
        </div>
      </section>
    );
  }

  if (!settings || settings.visible === false) {
    return null;
  }

  const categories: PortfolioCategory[] = settings.categories || [
    { key: '*', label: 'Tất Cả' },
    { key: 'app', label: 'Ứng Dụng' },
    { key: 'product', label: 'Sản Phẩm' },
    { key: 'branding', label: 'Thương Hiệu' },
    { key: 'books', label: 'Tài Liệu / Ấn Phẩm' },
  ];

  const items = (settings.items || []).filter(item => item.enabled !== false);
  const filteredItems = filter === '*' ? items : items.filter(item => item.category === filter);

  const columns = (settings.columns || 3) as 1 | 2 | 3 | 4;
  const itemsPerRow = columns;
  const itemsPerPage = displayedRows * itemsPerRow;
  const itemsToDisplay = filteredItems.slice(0, itemsPerPage);
  const hasMore = itemsPerPage < filteredItems.length;

  const remainingItems = Math.max(0, filteredItems.length - itemsPerPage);
  const remainingRows = remainingItems > 0 ? Math.ceil(remainingItems / itemsPerRow) : 0;

  const handleLoadMore = () => {
    setDisplayedRows(prev => {
      const newRows = prev + 3;
      const maxRows = Math.ceil(filteredItems.length / itemsPerRow);
      return Math.min(newRows, maxRows);
    });
  };

  return (
    <section id="portfolio" className="py-16 bg-white scroll-mt-20">
      <SectionHeader
        title={settings.title || 'Dự Án Tiêu Biểu'}
        description={settings.description}
      />

      <div className="container mx-auto px-4">
        {/* BỘ LỌC */}
        {settings.showFilter !== false && (
          <FilterButtons
            options={categories}
            activeKey={filter}
            onChange={setFilter}
          />
        )}

        {/* DANH SÁCH DỰ ÁN */}
        {filteredItems.length > 0 ? (
          <>
            <StaggerContainer key={`${filter}-${itemsPerPage}`}>
              <Grid columns={columns} gap="md">
                {itemsToDisplay.map((item) => (
                  <StaggerItem key={item.id}>
                    <PortfolioCard
                      item={item}
                      onPreview={setPreviewImage}
                    />
                  </StaggerItem>
                ))}
              </Grid>
            </StaggerContainer>

            {/* NÚT XEM THÊM */}
            {hasMore && (
              <div className="flex justify-center mt-8">
                <Button
                  variant="gradient"
                  onClick={handleLoadMore}
                >
                  Xem Thêm {remainingRows} Dòng ({remainingItems} dự án)
                </Button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-12">
            <Text color="muted">Chưa có dự án nào để hiển thị</Text>
          </div>
        )}
      </div>

      {/* Hidden Image for Preview */}
      {previewImage && (
        <div style={{ display: 'none' }}>
          <AntImage
            preview={{
              visible: !!previewImage,
              onVisibleChange: (visible) => {
                if (!visible) setPreviewImage('');
              },
              src: previewImage,
            }}
          />
        </div>
      )}
    </section>
  );
};

export default Portfolio;
