import React, { useEffect, useRef } from 'react';
import Quill from 'quill';
import 'quill/dist/quill.snow.css';
import { uploadImage } from '@/services/uploadApi';
import { message } from 'antd';

interface RichTextEditorProps {
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
}

const RichTextEditor: React.FC<RichTextEditorProps> = ({ value, onChange, placeholder }) => {
  const editorRef = useRef<HTMLDivElement>(null);
  const quillInstance = useRef<Quill | null>(null);
  const isInternalChange = useRef(false);

  // Define imageHandler inside the component scope so it can be used in useEffect
  const imageHandler = () => {
    const input = document.createElement('input');
    input.setAttribute('type', 'file');
    input.setAttribute('accept', 'image/*');
    input.click();

    input.onchange = async () => {
      const file = input.files ? input.files[0] : null;
      if (file) {
        try {
          const url = await uploadImage(file);
          const quill = quillInstance.current;
          if (quill) {
            const range = quill.getSelection(true);
            if (range) {
                quill.insertEmbed(range.index, 'image', url);
            }
          }
        } catch (error) {
          message.error('Image upload failed');
          console.error(error);
        }
      }
    };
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
    </div>
  );
};

export default RichTextEditor;
