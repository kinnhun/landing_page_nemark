import React, { useState, useEffect } from 'react';
import { Table, Button, Space, Tag, message, Popconfirm, Input } from 'antd';
import { EditOutlined, DeleteOutlined, PlusOutlined, SearchOutlined } from '@ant-design/icons';
import Link from 'next/link';
import AdminLayout from '@/layouts/AdminLayout';
import { getBlogPosts, deleteBlogPost } from '@/services/blogApi';
import type { BlogPost } from '@/types/blog';
import dayjs from 'dayjs';
import type { ReactElement } from 'react';

const BlogPostsPage = () => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchText, setSearchText] = useState('');

  const fetchPosts = async () => {
    setLoading(true);
    try {
      const data = await getBlogPosts({ search: searchText });
      setPosts(data);
    } catch (error) {
      message.error('Failed to load posts');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, [searchText]);

  const handleDelete = async (id: string) => {
    try {
      await deleteBlogPost(id);
      message.success('Post deleted');
      fetchPosts();
    } catch (error) {
      message.error('Failed to delete post');
    }
  };

  const columns = [
    {
      title: 'Title',
      dataIndex: 'title',
      key: 'title',
      render: (text: string, record: BlogPost) => (
        <Link href={`/admin/blog/edit/${record.id}`} className="text-blue-600 hover:underline">
          {text}
        </Link>
      ),
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => {
        let color = 'default';
        if (status === 'published') color = 'green';
        if (status === 'draft') color = 'orange';
        if (status === 'scheduled') color = 'blue';
        return <Tag color={color}>{status.toUpperCase()}</Tag>;
      },
    },
    {
      title: 'Created At',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (date: string) => dayjs(date).format('YYYY-MM-DD HH:mm'),
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_: any, record: BlogPost) => (
        <Space>
          <Link href={`/admin/blog/edit/${record.id}`}>
            <Button icon={<EditOutlined />} />
          </Link>
          <Popconfirm title="Are you sure?" onConfirm={() => handleDelete(record.id)}>
            <Button icon={<DeleteOutlined />} danger />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <>
      <div className="mb-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">Blog Posts</h1>
        <Link href="/admin/blog/new">
          <Button type="primary" icon={<PlusOutlined />}>
            New Post
          </Button>
        </Link>
      </div>

      <div className="mb-4">
        <Input
          placeholder="Search posts..."
          prefix={<SearchOutlined />}
          onChange={(e) => setSearchText(e.target.value)}
          style={{ width: 300 }}
        />
      </div>

      <Table
        columns={columns}
        dataSource={posts}
        rowKey="id"
        loading={loading}
      />
    </>
  );
};

BlogPostsPage.getLayout = function getLayout(page: ReactElement) {
  return <AdminLayout>{page}</AdminLayout>;
};

export default BlogPostsPage;
