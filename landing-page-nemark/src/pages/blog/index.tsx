import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/router';
import { Input, Select, Pagination, Tag, Spin } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { getBlogPosts, getBlogCategories, getBlogTags } from '@/services/blogApi';
import type { BlogPost, BlogCategory, BlogTag } from '@/types/blog';
import dayjs from 'dayjs';

const { Option } = Select;

const BlogPage = () => {
  const router = useRouter();
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [featuredPosts, setFeaturedPosts] = useState<BlogPost[]>([]);
  const [categories, setCategories] = useState<BlogCategory[]>([]);
  const [tags, setTags] = useState<BlogTag[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Filters
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>(undefined);
  const [selectedTag, setSelectedTag] = useState<string | undefined>(undefined);
  
  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 9;

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [postsData, featuredData, catsData, tagsData] = await Promise.all([
          getBlogPosts({ 
            status: 'published',
            search: search || undefined,
            categoryId: selectedCategory,
            tagId: selectedTag
          }),
          getBlogPosts({ 
            status: 'published',
            isFeatured: true
          }),
          getBlogCategories(),
          getBlogTags()
        ]);
        setPosts(postsData);
        setFeaturedPosts(featuredData.slice(0, 3));
        setCategories(catsData.filter(c => c.isActive));
        setTags(tagsData);
      } catch (error) {
        console.error('Failed to load blog data', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [search, selectedCategory, selectedTag]);
  
  // Pagination logic
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const currentPosts = posts.slice(startIndex, endIndex);
  const totalPosts = posts.length;

  return (
    <>
      <Head>
        <title>Blog - Tin tức & Kiến thức</title>
        <meta name="description" content="Cập nhật tin tức, kiến thức và chia sẻ mới nhất từ chúng tôi." />
      </Head>

      <Header />

      <main className="pt-[120px] pb-20 bg-gray-50 min-h-screen">
        <div className="container mx-auto px-4">
          {/* Header Section */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Blog & Tin Tức</h1>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Khám phá những bài viết mới nhất về công nghệ, marketing và xu hướng phát triển web.
            </p>
          </div>

          {/* Filter & Search Bar */}
          <div className="bg-white p-6 rounded-lg shadow-sm mb-10">
            <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
              <div className="w-full md:w-1/3">
                <Input 
                  size="large" 
                  placeholder="Tìm kiếm bài viết..." 
                  prefix={<SearchOutlined />} 
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  allowClear
                />
              </div>
              
              <div className="flex gap-4 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
                <Select
                  size="large"
                  placeholder="Danh mục"
                  style={{ width: 200 }}
                  allowClear
                  onChange={setSelectedCategory}
                  value={selectedCategory}
                >
                  {categories.map(c => (
                    <Option key={c.id} value={c.id}>{c.name}</Option>
                  ))}
                </Select>

                <Select
                  size="large"
                  placeholder="Thẻ (Tag)"
                  style={{ width: 200 }}
                  allowClear
                  onChange={setSelectedTag}
                  value={selectedTag}
                >
                  {tags.map(t => (
                    <Option key={t.id} value={t.id}>{t.name}</Option>
                  ))}
                </Select>
              </div>
            </div>
          </div>

          {/* Featured Posts */}
          {!search && !selectedCategory && !selectedTag && featuredPosts.length > 0 && (
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Bài viết nổi bật</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {featuredPosts.map(post => (
                  <article key={post.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
                    <Link href={`/blog/${post.slug}`} className="block relative h-56 overflow-hidden group">
                      <Image
                        src={post.thumbnailUrl || '/assets/img/blog-placeholder.jpg'}
                        alt={post.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <span className="absolute top-4 left-4 bg-yellow-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                        Featured
                      </span>
                    </Link>
                    <div className="p-6">
                      <div className="flex items-center gap-2 mb-3 text-xs text-gray-500">
                        <span>{dayjs(post.publishedAt || post.createdAt).format('DD MMM, YYYY')}</span>
                        <span>•</span>
                        <span className="text-blue-600 font-medium">
                          {categories.find(c => c.id === post.categoryId)?.name || 'Uncategorized'}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 hover:text-blue-600 transition-colors">
                        <Link href={`/blog/${post.slug}`}>
                          {post.title}
                        </Link>
                      </h3>
                      <p className="text-gray-600 mb-4 line-clamp-2 text-sm">
                        {post.excerpt}
                      </p>
                      <Link href={`/blog/${post.slug}`} className="text-blue-600 font-medium text-sm hover:underline">
                        Đọc tiếp →
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* Posts Grid */}
          {loading ? (
            <div className="flex justify-center py-20">
              <Spin size="large" />
            </div>
          ) : currentPosts.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {currentPosts.map(post => (
                  <article key={post.id} className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-300 flex flex-col h-full">
                    <Link href={`/blog/${post.slug}`} className="block relative h-48 overflow-hidden group">
                      <Image
                        src={post.thumbnailUrl || '/assets/img/blog-placeholder.jpg'}
                        alt={post.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      {post.isFeatured && (
                        <span className="absolute top-4 left-4 bg-yellow-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                          Featured
                        </span>
                      )}
                    </Link>
                    
                    <div className="p-6 flex flex-col grow">
                      <div className="flex items-center gap-2 mb-3 text-xs text-gray-500">
                        <span>{dayjs(post.publishedAt || post.createdAt).format('DD MMM, YYYY')}</span>
                        <span>•</span>
                        <span className="text-blue-600 font-medium">
                          {categories.find(c => c.id === post.categoryId)?.name || 'Uncategorized'}
                        </span>
                      </div>

                      <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 hover:text-blue-600 transition-colors">
                        <Link href={`/blog/${post.slug}`}>
                          {post.title}
                        </Link>
                      </h3>

                      <p className="text-gray-600 mb-4 line-clamp-3 text-sm grow">
                        {post.excerpt}
                      </p>

                      <div className="mt-auto pt-4 border-t border-gray-100 flex justify-between items-center">
                        <Link href={`/blog/${post.slug}`} className="text-blue-600 font-medium text-sm hover:underline">
                          Đọc tiếp →
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
              
              {/* Pagination */}
              {totalPosts > pageSize && (
                <div className="mt-12 flex justify-center">
                  <Pagination
                    current={currentPage}
                    total={totalPosts}
                    pageSize={pageSize}
                    onChange={(page) => {
                      setCurrentPage(page);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    showSizeChanger={false}
                    showTotal={(total, range) => `${range[0]}-${range[1]} của ${total} bài viết`}
                  />
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-20 bg-white rounded-lg">
              <p className="text-gray-500 text-lg">Không tìm thấy bài viết nào phù hợp.</p>
              <button 
                onClick={() => { setSearch(''); setSelectedCategory(undefined); setSelectedTag(undefined); }}
                className="mt-4 text-blue-600 hover:underline"
              >
                Xóa bộ lọc
              </button>
            </div>
          )}
        </div>
      </main>

    
    </>
  );
};

export default BlogPage;
