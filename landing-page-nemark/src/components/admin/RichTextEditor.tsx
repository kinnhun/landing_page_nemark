import React, { useEffect, useRef, useState } from 'react';
import Quill from 'quill';
import 'quill/dist/quill.snow.css';
import { uploadImage } from '@/services/uploadApi';
import { message, Modal, Input, Radio, Form } from 'antd';
import ImageFigure from '@/utils/quill-image-figure';

// Register the custom blot
Quill.register(ImageFigure);

interface RichTextEditorProps {
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
}

const RichTextEditor: React.FC<RichTextEditorProps> = ({ value, onChange, placeholder }) => {
  const editorRef = useRef<HTMLDivElement>(null);
  const quillInstance = useRef<Quill | null>(null);
  const isInternalChange = useRef(false);

  // Modal State
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [currentFile, setCurrentFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [form] = Form.useForm();

  const imageHandler = () => {
    const input = document.createElement('input');
    input.setAttribute('type', 'file');
    input.setAttribute('accept', 'image/*');
    input.click();

    input.onchange = () => {
      const file = input.files ? input.files[0] : null;
      if (file) {
        setCurrentFile(file);
        setPreviewUrl(URL.createObjectURL(file));
        form.resetFields();
        setIsModalVisible(true);
      }
    };
  };

  const handleInsertImage = async () => {
    try {
      const values = await form.validateFields();
      if (!currentFile) return;

      const url = await uploadImage(currentFile);
      const quill = quillInstance.current;
      
      if (quill) {
        const range = quill.getSelection(true);
        if (range) {
            quill.insertEmbed(range.index, 'imageFigure', {
                url: url,
                caption: values.caption,
                align: values.align
            });
            // Move cursor after the image
            quill.setSelection(range.index + 1, 0);
        }
      }
      
      setIsModalVisible(false);
      setCurrentFile(null);
      setPreviewUrl('');
    } catch (error) {
      message.error('Image upload failed or form invalid');
      console.error(error);
    }
  };

  useEffect(() => {
    if (editorRef.current && !quillInstance.current) {
      const quill = new Quill(editorRef.current, {
        theme: 'snow',
        placeholder: placeholder || 'Write something...',
        modules: {
          toolbar: {
            container: [
              [{ 'header': [1, 2, 3, 4, 5, 6, false] }],
              ['bold', 'italic', 'underline', 'strike', 'blockquote'],
              [{ 'list': 'ordered' }, { 'list': 'bullet' }, { 'indent': '-1' }, { 'indent': '+1' }],
              [{ 'align': [] }],
              ['link', 'image', 'video'],
              ['clean']
            ],
            handlers: {
              image: imageHandler
            }
          }
        }
      });

      quillInstance.current = quill;

      // Set initial value
      if (value) {
         const delta = quill.clipboard.convert({ html: value });
         quill.setContents(delta, 'silent');
      }

      quill.on('text-change', () => {
        if (onChange) {
          isInternalChange.current = true;
          const html = editorRef.current?.querySelector('.ql-editor')?.innerHTML || '';
          onChange(html === '<p><br></p>' ? '' : html);
          isInternalChange.current = false;
        }
      });
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Update content when value prop changes externally
  useEffect(() => {
    if (quillInstance.current && value !== undefined && !isInternalChange.current) {
      const currentContent = quillInstance.current.root.innerHTML;
      // Simple check to avoid cursor jumping or unnecessary updates
      if (currentContent !== value && value !== '' && currentContent !== '<p><br></p>') {
         const delta = quillInstance.current.clipboard.convert({ html: value });
         quillInstance.current.setContents(delta, 'silent');
      } else if (value === '' && currentContent !== '<p><br></p>') {
         quillInstance.current.setText('');
      }
    }
  }, [value]);

  return (
    <div className="bg-white rich-text-editor-container">
      <div ref={editorRef} style={{ height: '400px', marginBottom: '50px' }} />
      
      <Modal
        title="Insert Image"
        open={isModalVisible}
        onOk={handleInsertImage}
        onCancel={() => setIsModalVisible(false)}
        okText="Insert"
      >
        <div className="mb-4 flex justify-center">
            {previewUrl && <img src={previewUrl} alt="Preview" style={{ maxHeight: '200px' }} />}
        </div>
        <Form form={form} layout="vertical" initialValues={{ align: 'center' }}>
            <Form.Item name="caption" label="Caption">
                <Input placeholder="Enter image caption" />
            </Form.Item>
            <Form.Item name="align" label="Alignment">
                <Radio.Group>
                    <Radio.Button value="left">Left</Radio.Button>
                    <Radio.Button value="center">Center</Radio.Button>
                    <Radio.Button value="right">Right</Radio.Button>
                </Radio.Group>
            </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default RichTextEditor;
