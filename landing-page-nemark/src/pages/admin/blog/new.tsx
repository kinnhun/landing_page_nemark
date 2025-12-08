import React, { useState, useEffect } from 'react';
import { Form, Input, Button, Select, Switch, DatePicker, message, Upload } from 'antd';
import { UploadOutlined, ArrowLeftOutlined } from '@ant-design/icons';
import { useRouter } from 'next/router';
import AdminLayout from '@/layouts/AdminLayout';
import { getBlogPostById, createBlogPost, updateBlogPost, getBlogCategories, getBlogTags } from '@/services/blogApi';
import { uploadImage } from '@/services/uploadApi';
import dynamic from 'next/dynamic';
import type { BlogPost, BlogCategory, BlogTag } from '@/types/blog';

const RichTextEditor = dynamic(() => import('@/components/admin/RichTextEditor'), { ssr: false });
import dayjs from 'dayjs';
import type { ReactElement } from 'react';

const { Option } = Select;

const BlogPostEditor = () => {
  const router = useRouter();
  const { id } = router.query;
  const isEditing = !!id;

  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState<BlogCategory[]>([]);
  const [tags, setTags] = useState<BlogTag[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [cats, tgs] = await Promise.all([getBlogCategories(), getBlogTags()]);
        setCategories(cats);
        setTags(tgs);

        if (isEditing && typeof id === 'string') {
          setLoading(true);
          const post = await getBlogPostById(id);
          
          // Set form fields with all post data including content
          form.setFieldsValue({
            title: post.title,
            slug: post.slug,
            excerpt: post.excerpt,
            content: post.content,
            status: post.status,
            isFeatured: post.isFeatured,
            categoryId: post.categoryId,
            tags: post.tags,
            thumbnailUrl: post.thumbnailUrl,
            scheduledAt: post.scheduledAt ? dayjs(post.scheduledAt) : null,
          });
          setLoading(false);
        }
      } catch (error) {
        message.error('Failed to load data');
        setLoading(false);
      }
    };

    if (router.isReady) {
      fetchData();
    }
  }, [router.isReady, id, isEditing, form]);

  const onFinish = async (values: any) => {
    setLoading(true);
    try {
      const postData = {
        ...values,
        scheduledAt: values.scheduledAt ? values.scheduledAt.toISOString() : null,
      };

      if (isEditing && typeof id === 'string') {
        await updateBlogPost(id, postData);
        message.success('Post updated successfully');
      } else {
        await createBlogPost(postData);
        message.success('Post created successfully');
      }
      router.push('/admin/blog');
    } catch (error) {
      message.error('Failed to save post');
    } finally {
      setLoading(false);
    }
  };

  const handleThumbnailUpload = async (file: File) => {
    try {
      const url = await uploadImage(file);
      form.setFieldValue('thumbnailUrl', url);
      message.success('Thumbnail uploaded successfully');
    } catch (error) {
      message.error('Thumbnail upload failed');
    }
    return false; // Prevent default upload behavior
  };

  return (
    <>
      <div className="mb-4">
        <Button icon={<ArrowLeftOutlined />} onClick={() => router.push('/admin/blog')}>
          Back to List
        </Button>
      </div>
      
      <h1 className="text-2xl font-bold mb-6">{isEditing ? 'Edit Post' : 'New Post'}</h1>

      {isEditing && loading ? (
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading post data...</p>
          </div>
        </div>
      ) : (
        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          initialValues={{ status: 'draft', isFeatured: false }}
        >
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            <Form.Item
              name="title"
              label="Title"
              rules={[{ required: true, message: 'Please enter title' }]}
            >
              <Input onChange={(e) => {
                if (!isEditing) {
                    const slug = e.target.value.toLowerCase()
                        .replace(/[^a-z0-9]+/g, '-')
                        .replace(/(^-|-$)+/g, '');
                    form.setFieldValue('slug', slug);
                }
              }} />
            </Form.Item>

            <Form.Item
              name="slug"
              label="Slug"
              rules={[{ required: true, message: 'Please enter slug' }]}
            >
              <Input />
            </Form.Item>

            <Form.Item
              name="excerpt"
              label="Excerpt"
            >
              <Input.TextArea rows={3} />
            </Form.Item>

            <Form.Item
              name="content"
              label="Content"
              rules={[{ required: true, message: 'Please enter content' }]}
            >
              <RichTextEditor placeholder="Write your post content here..." />
            </Form.Item>
          </div>

          <div className="space-y-4">
            <div className="bg-white p-4 rounded shadow">
              <h3 className="font-bold mb-4">Publishing</h3>
              <Form.Item name="status" label="Status">
                <Select>
                  <Option value="draft">Draft</Option>
                  <Option value="published">Published</Option>
                  <Option value="scheduled">Scheduled</Option>
                  <Option value="archived">Archived</Option>
                </Select>
              </Form.Item>

              <Form.Item
                noStyle
                shouldUpdate={(prev, current) => prev.status !== current.status}
              >
                {({ getFieldValue }) => 
                  getFieldValue('status') === 'scheduled' ? (
                    <Form.Item name="scheduledAt" label="Schedule Date">
                      <DatePicker showTime className="w-full" />
                    </Form.Item>
                  ) : null
                }
              </Form.Item>

              <Form.Item name="isFeatured" valuePropName="checked" label="Featured Post">
                <Switch />
              </Form.Item>

              <Button type="primary" htmlType="submit" loading={loading} block>
                Save Post
              </Button>
            </div>

            <div className="bg-white p-4 rounded shadow">
              <h3 className="font-bold mb-4">Organization</h3>
              <Form.Item name="categoryId" label="Category">
                <Select placeholder="Select category">
                  {categories.map(c => (
                    <Option key={c.id} value={c.id}>{c.name}</Option>
                  ))}
                </Select>
              </Form.Item>

              <Form.Item name="tags" label="Tags">
                <Select mode="multiple" placeholder="Select tags">
                  {tags.map(t => (
                    <Option key={t.id} value={t.id}>{t.name}</Option>
                  ))}
                </Select>
              </Form.Item>
            </div>

            <div className="bg-white p-4 rounded shadow">
              <h3 className="font-bold mb-4">Media</h3>
              <Form.Item name="thumbnailUrl" label="Thumbnail URL">
                <Input placeholder="https://..." />
              </Form.Item>
              <Upload 
                beforeUpload={handleThumbnailUpload} 
                showUploadList={false}
                accept="image/*"
              >
                <Button icon={<UploadOutlined />}>Upload Thumbnail</Button>
              </Upload>
              <Form.Item
                noStyle
                shouldUpdate={(prev, current) => prev.thumbnailUrl !== current.thumbnailUrl}
              >
                {({ getFieldValue }) => {
                  const url = getFieldValue('thumbnailUrl');
                  return url ? (
                    <div className="mt-2">
                      <img src={url} alt="Thumbnail" className="w-full h-auto rounded" />
                    </div>
                  ) : null;
                }}
              </Form.Item>
            </div>
          </div>
        </div>
      </Form>
      )}
    </>
  );
};

BlogPostEditor.getLayout = function getLayout(page: ReactElement) {
  return <AdminLayout>{page}</AdminLayout>;
};

export default BlogPostEditor;
