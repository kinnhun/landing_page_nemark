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
import ReactMarkdown from 'react-markdown';

interface BlogPostProps {
  post: BlogPost | null;
  category: BlogCategory | null;
  tags: BlogTag[];
  relatedPosts: BlogPost[];
  error?: string;
}

const BlogPostDetail = ({ post, category, tags, relatedPosts, error }: BlogPostProps) => {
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

        <div className="container mx-auto px-4 max-w-4xl">
          {/* Breadcrumb */}
          <div className="mb-8">
            <Breadcrumb
              items={[
                { title: <Link href="/">Trang chủ</Link> },
                { title: <Link href="/blog">Blog</Link> },
                { title: category?.name || 'Bài viết' },
                { title: post.title },
              ]}
            />
          </div>

          {/* Content */}
          <article className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-a:text-blue-600 hover:prose-a:text-blue-500 prose-code:bg-gray-100 prose-code:px-1 prose-code:py-0.5 prose-code:rounded prose-pre:bg-gray-900 prose-pre:text-gray-100">
            {!post.thumbnailUrl && (
              <h1 className="text-4xl font-bold text-gray-900 mb-8">{post.title}</h1>
            )}
            
            {/* Render Markdown Content */}
            <ReactMarkdown>
                {post.content}
            </ReactMarkdown>
          </article>

          {/* Share Buttons */}
          <div className="mt-12 pt-8 border-t border-gray-100">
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
              <Button 
                icon={<LinkOutlined />} 
                onClick={() => handleShare('copy')}
              >
                Copy Link
              </Button>
            </div>
          </div>

          {/* Tags */}
          {tags.length > 0 && (
            <div className="mt-12 pt-8 border-t border-gray-100">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <FolderOutlined /> Tags:
              </h3>
              <div className="flex flex-wrap gap-2">
                {tags.map(tag => (
                  <Link key={tag.id} href={`/blog?tagId=${tag.id}`}>
                    <Tag className="cursor-pointer hover:text-blue-600 px-3 py-1 text-sm">
                      #{tag.name}
                    </Tag>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Related Posts */}
          {relatedPosts.length > 0 && (
            <div className="mt-12 pt-8 border-t border-gray-100">
              <h3 className="text-2xl font-bold mb-6">Bài viết liên quan</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedPosts.map(relatedPost => (
                  <Link 
                    key={relatedPost.id} 
                    href={`/blog/${relatedPost.slug}`}
                    className="group"
                  >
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
                        <h4 className="font-bold text-gray-900 line-clamp-2 group-hover:text-blue-600 transition-colors">
                          {relatedPost.title}
                        </h4>
                        <p className="text-sm text-gray-500 mt-2">
                          {dayjs(relatedPost.publishedAt || relatedPost.createdAt).format('DD MMM, YYYY')}
                        </p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="mt-12 flex justify-between items-center">
            <Link href="/blog">
              <Button icon={<ArrowLeftOutlined />} size="large">Quay lại danh sách</Button>
            </Link>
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
    
    // Fetch category and tags details if needed
    let category = null;
    let tags: BlogTag[] = [];
    let relatedPosts: BlogPost[] = [];

    if (post.categoryId) {
      const allCategories = await getBlogCategories();
      category = allCategories.find(c => c.id === post.categoryId) || null;
    }

    if (post.tags && post.tags.length > 0) {
      const allTags = await getBlogTags();
      tags = allTags.filter(t => post.tags.includes(t.id));
    }

    // Get related posts (same category, limit 3)
    if (post.categoryId) {
      const allPosts = await getBlogPosts({ 
        status: 'published',
        categoryId: post.categoryId 
      });
      relatedPosts = allPosts
        .filter(p => p.id !== post.id)
        .slice(0, 3);
    }

    return {
      props: {
        post,
        category,
        tags,
        relatedPosts,
      },
    };
  } catch (error) {
    return {
      props: {
        error: 'Post not found',
        post: null,
        category: null,
        tags: [],
        relatedPosts: [],
      },
    };
  }
};

export default BlogPostDetail;
