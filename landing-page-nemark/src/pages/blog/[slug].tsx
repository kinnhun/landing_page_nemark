import React from 'react';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { Tag, Spin, Breadcrumb, Button } from 'antd';
import { CalendarOutlined, UserOutlined, FolderOutlined, ArrowLeftOutlined, ShareAltOutlined, FacebookFilled, LinkedinFilled, TwitterOutlined, LinkOutlined } from '@ant-design/icons';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { getBlogPostBySlug, getBlogCategories, getBlogTags, getBlogPosts } from '@/services/blogApi';
import type { BlogPost, BlogCategory, BlogTag } from '@/types/blog';
import dayjs from 'dayjs';
import 'quill/dist/quill.snow.css';

interface BlogPostProps {
  post: BlogPost | null;
  category: BlogCategory | null;
  tags: BlogTag[];
  relatedPosts: BlogPost[];
  recentPosts: BlogPost[];
  allCategories: BlogCategory[];
  allTags: BlogTag[];
  error?: string;
}

const BlogPostDetail = ({ post, category, tags, relatedPosts, recentPosts, allCategories, allTags, error }: BlogPostProps) => {
  const router = useRouter();

  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
  const shareTitle = post?.title || '';

  const handleShare = (platform: string) => {
    let url = '';
    switch (platform) {
      case 'facebook':
        url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
        break;
      case 'linkedin':
        url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`;
        break;
      case 'twitter':
        url = `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareTitle)}`;
        break;
      case 'copy':
        if (typeof navigator !== 'undefined' && navigator.clipboard) {
          navigator.clipboard.writeText(shareUrl);
          alert('Link đã được copy!');
        }
        return;
    }
    if (url) window.open(url, '_blank', 'width=600,height=400');
  };

  if (router.isFallback) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Spin size="large" />
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center">
        <h1 className="text-2xl font-bold mb-4">Bài viết không tồn tại</h1>
        <Link href="/blog" className="text-blue-600 hover:underline">
          Quay lại trang Blog
        </Link>
      </div>
    );
  }

  return (
    <>
      <Head>
        <title>{post.seoTitle || post.title}</title>
        <meta name="description" content={post.seoDescription || post.excerpt || ''} />
        <meta property="og:title" content={post.seoTitle || post.title} />
        <meta property="og:description" content={post.seoDescription || post.excerpt || ''} />
        {post.ogImage && <meta property="og:image" content={post.ogImage} />}
        <meta property="og:type" content="article" />
      </Head>

      <Header />

      <main className="pt-[120px] pb-20 bg-white min-h-screen">
        {/* Hero / Cover Image */}
        {post.thumbnailUrl && (
          <div className="w-full h-[400px] relative mb-12">
            <Image
              src={post.thumbnailUrl}
              alt={post.title}
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-black/40" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="container mx-auto px-4 text-center text-white">
                <div className="mb-4">
                  <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                    {category?.name || 'Blog'}
                  </span>
                </div>
                <h1 className="text-3xl md:text-5xl font-bold mb-6 max-w-4xl mx-auto leading-tight">
                  {post.title}
                </h1>
                <div className="flex items-center justify-center gap-6 text-sm md:text-base text-gray-200">
                  <span className="flex items-center gap-2">
                    <CalendarOutlined /> {dayjs(post.publishedAt || post.createdAt).format('DD/MM/YYYY')}
                  </span>
                  <span className="flex items-center gap-2">
                    <UserOutlined /> Admin
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="container mx-auto px-4">
          {/* Breadcrumb */}
          <div className="mb-8 max-w-6xl mx-auto">
            <Breadcrumb
              items={[
                { title: <Link href="/">Trang chủ</Link> },
                { title: <Link href="/blog">Blog</Link> },
                { title: category?.name || 'Bài viết' },
                { title: post.title },
              ]}
            />
          </div>

          {/* Two-column layout: content + sidebar */}
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2 min-w-0 overflow-hidden">
              <article className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-a:text-blue-600 hover:prose-a:text-blue-500 prose-code:bg-gray-100 prose-code:px-1 prose-code:py-0.5 prose-code:rounded prose-pre:bg-gray-900 prose-pre:text-gray-100 break-words">
                {!post.thumbnailUrl && (
                  <h1 className="text-4xl font-bold text-gray-900 mb-8">{post.title}</h1>
                )}

                {/* Render HTML Content */}
                <div 
                  className="blog-content"
                  dangerouslySetInnerHTML={{ __html: post.content }} 
                />
              </article>

              {/* Author box */}
              <div className="mt-12 border-t pt-8">
                <div className="flex items-center gap-4">
                      <div className="w-20 h-20 rounded-full overflow-hidden">
                        <Image
                          src={'/assets/img/avatar-placeholder.png'}
                          alt={post?.authorId || 'Admin'}
                          width={80}
                          height={80}
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <h4 className="font-bold">{post?.authorId ? 'Tác giả' : 'Admin'}</h4>
                        <p className="text-sm text-gray-600">{''}</p>
                      </div>
                </div>
              </div>

              {/* Share Buttons */}
              <div className="mt-8">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                  <ShareAltOutlined /> Chia sẻ bài viết:
                </h3>
                <div className="flex gap-3 flex-wrap">
                  <Button
                    icon={<FacebookFilled />}
                    onClick={() => handleShare('facebook')}
                    className="bg-blue-600 text-white hover:bg-blue-700 border-0"
                  >
                    Facebook
                  </Button>
                  <Button
                    icon={<LinkedinFilled />}
                    onClick={() => handleShare('linkedin')}
                    className="bg-blue-700 text-white hover:bg-blue-800 border-0"
                  >
                    LinkedIn
                  </Button>
                  <Button
                    icon={<TwitterOutlined />}
                    onClick={() => handleShare('twitter')}
                    className="bg-sky-500 text-white hover:bg-sky-600 border-0"
                  >
                    Twitter
                  </Button>
                  <Button icon={<LinkOutlined />} onClick={() => handleShare('copy')}>
                    Copy Link
                  </Button>
                </div>
              </div>

              {/* Tags & Related */}
              {tags.length > 0 && (
                <div className="mt-12 pt-8 border-t border-gray-100">
                  <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                    <FolderOutlined /> Tags:
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {tags.map(tag => (
                      <Link key={tag.id} href={`/blog?tagId=${tag.id}`}>
                        <Tag className="cursor-pointer hover:text-blue-600 px-3 py-1 text-sm">#{tag.name}</Tag>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {relatedPosts.length > 0 && (
                <div className="mt-12 pt-8 border-t border-gray-100">
                  <h3 className="text-2xl font-bold mb-6">Bài viết liên quan</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {relatedPosts.map(relatedPost => (
                      <Link key={relatedPost.id} href={`/blog/${relatedPost.slug}`} className="group">
                        <div className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                          <div className="relative h-40">
                            <Image
                              src={relatedPost.thumbnailUrl || '/assets/img/blog-placeholder.jpg'}
                              alt={relatedPost.title}
                              fill
                              className="object-cover group-hover:scale-110 transition-transform duration-300"
                            />
                          </div>
                          <div className="p-4">
                            <h4 className="font-bold text-gray-900 line-clamp-2 group-hover:text-blue-600 transition-colors">{relatedPost.title}</h4>
                            <p className="text-sm text-gray-500 mt-2">{dayjs(relatedPost.publishedAt || relatedPost.createdAt).format('DD MMM, YYYY')}</p>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Back link */}
              <div className="mt-12 flex justify-between items-center">
                <Link href="/blog">
                  <Button icon={<ArrowLeftOutlined />} size="large">Quay lại danh sách</Button>
                </Link>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="md:col-span-1 min-w-0">
              {/* Search */}
              <div className="mb-6">
                <input type="search" placeholder="Tìm kiếm..." className="w-full px-3 py-2 border rounded" />
              </div>

              {/* Recent posts */}
              <div className="mb-6 bg-white p-4 rounded shadow-sm">
                <h4 className="font-bold mb-3">Bài viết mới</h4>
                <ul>
                  {recentPosts && recentPosts.length > 0 ? (
                    recentPosts.map(rp => (
                      <li key={rp.id} className="mb-3">
                        <Link href={`/blog/${rp.slug}`} className="text-sm text-gray-800 hover:text-blue-600">
                          {rp.title}
                        </Link>
                      </li>
                    ))
                  ) : (
                    <li className="text-sm text-gray-500">Chưa có bài viết</li>
                  )}
                </ul>
              </div>

              {/* Categories */}
              <div className="mb-6 bg-white p-4 rounded shadow-sm">
                <h4 className="font-bold mb-3">Chuyên mục</h4>
                <ul>
                  {allCategories && allCategories.length > 0 ? (
                    allCategories.map(cat => (
                      <li key={cat.id} className="mb-2">
                        <Link href={`/blog?categoryId=${cat.id}`} className="text-sm text-gray-800 hover:text-blue-600">
                          {cat.name}
                        </Link>
                      </li>
                    ))
                  ) : (
                    <li className="text-sm text-gray-500">Chưa có chuyên mục</li>
                  )}
                </ul>
              </div>

              {/* Tags */}
              <div className="mb-6 bg-white p-4 rounded shadow-sm">
                <h4 className="font-bold mb-3">Từ khóa</h4>
                <div className="flex flex-wrap gap-2">
                  {allTags && allTags.length > 0 ? (
                    allTags.map(t => (
                      <Link key={t.id} href={`/blog?tagId=${t.id}`} className="text-xs bg-gray-100 px-2 py-1 rounded text-gray-700 hover:bg-gray-200">
                        {t.name}
                      </Link>
                    ))
                  ) : (
                    <span className="text-sm text-gray-500">Chưa có tag</span>
                  )}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>

    </>
  );
};

export const getServerSideProps = async (context: any) => {
  const { slug } = context.params;

  try {
    const post = await getBlogPostBySlug(slug);
    // fetch site-wide sidebar data
    const allCategories = await getBlogCategories();
    const allTags = await getBlogTags();
    const allPosts = await getBlogPosts({ status: 'published' });

    // recent posts (limit 8)
    const recentPosts = (allPosts || []).slice(0, 8);

    // Fetch category and tags details if needed
    let category = null;
    let tags: BlogTag[] = [];
    let relatedPosts: BlogPost[] = [];

    if (post.categoryId) {
      category = allCategories.find(c => c.id === post.categoryId) || null;
      relatedPosts = (allPosts || [])
        .filter(p => p.categoryId === post.categoryId && p.id !== post.id)
        .slice(0, 3);
    }

    if (post.tags && post.tags.length > 0) {
      tags = (allTags || []).filter(t => post.tags.includes(t.id));
    }

    return {
      props: {
        post,
        category,
        tags,
        relatedPosts,
        recentPosts,
        allCategories,
        allTags,
      },
    };
  } catch (error) {
    console.error(error);
    return {
      props: {
        error: 'Post not found',
        post: null,
        category: null,
        tags: [],
        relatedPosts: [],
        recentPosts: [],
        allCategories: [],
        allTags: [],
      },
    };
  }
};

export default BlogPostDetail;
