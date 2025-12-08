import React, { useState, useEffect } from 'react';
import { Table, Button, Space, Modal, Form, Input, message, Popconfirm } from 'antd';
import { EditOutlined, DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import AdminLayout from '@/layouts/AdminLayout';
import { getBlogTags, createBlogTag, updateBlogTag, deleteBlogTag } from '@/services/blogApi';
import type { BlogTag } from '@/types/blog';
import type { ReactElement } from 'react';

const BlogTagsPage = () => {
  const [tags, setTags] = useState<BlogTag[]>([]);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTag, setEditingTag] = useState<BlogTag | null>(null);
  const [form] = Form.useForm();

  const fetchTags = async () => {
    setLoading(true);
    try {
      const data = await getBlogTags();
      setTags(data);
    } catch (error) {
      message.error('Failed to load tags');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTags();
  }, []);

  const handleAdd = () => {
    setEditingTag(null);
    form.resetFields();
    setIsModalOpen(true);
  };

  const handleEdit = (record: BlogTag) => {
    setEditingTag(record);
    form.setFieldsValue(record);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteBlogTag(id);
      message.success('Tag deleted');
      fetchTags();
    } catch (error) {
      message.error('Failed to delete tag');
    }
  };

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      if (editingTag) {
        await updateBlogTag(editingTag.id, values);
        message.success('Tag updated');
      } else {
        await createBlogTag(values);
        message.success('Tag created');
      }
      setIsModalOpen(false);
      fetchTags();
    } catch (error) {
      // Validation failed or API error
    }
  };

  const columns = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Slug',
      dataIndex: 'slug',
      key: 'slug',
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_: any, record: BlogTag) => (
        <Space>
          <Button icon={<EditOutlined />} onClick={() => handleEdit(record)} />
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
        <h1 className="text-2xl font-bold">Blog Tags</h1>
        <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
          Add Tag
        </Button>
      </div>

      <Table
        columns={columns}
        dataSource={tags}
        rowKey="id"
        loading={loading}
      />

      <Modal
        title={editingTag ? 'Edit Tag' : 'Add Tag'}
        open={isModalOpen}
        onOk={handleOk}
        onCancel={() => setIsModalOpen(false)}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="name"
            label="Name"
            rules={[{ required: true, message: 'Please enter tag name' }]}
          >
            <Input onChange={(e) => {
                if (!editingTag) {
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
        </Form>
      </Modal>
    </>
  );
};

BlogTagsPage.getLayout = function getLayout(page: ReactElement) {
  return <AdminLayout>{page}</AdminLayout>;
};

export default BlogTagsPage;
