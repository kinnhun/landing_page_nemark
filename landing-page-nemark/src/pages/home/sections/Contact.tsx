import React, { useState } from "react";
import { Reveal, StaggerContainer, StaggerItem } from '@/components/Reveal';
import { SectionHeader, ContactInfoCard, Grid, LoadingSpinner, Button, Card } from '@/components/shared';
import { useContactSettings } from '@/hooks/api';
import type { ContactSettings, ContactFormField } from '@/types/contact';
import { message } from 'antd';

const Contact = () => {
  const [submitting, setSubmitting] = useState(false);
  const { data: settings, isLoading } = useContactSettings();

  if (isLoading) {
    return (
      <section id="contact" className="py-16 bg-white scroll-mt-20">
        <div className="container mx-auto px-4">
          <LoadingSpinner />
        </div>
      </section>
    );
  }

  if (!settings || settings.visible === false) {
    return null;
  }

  const contactInfo = (settings.contactInfo || []).filter(info => info.enabled !== false);
  const formFields = (settings.formFields || []).filter(field => field.enabled !== false);
  const contactInfoColumns = (settings.contactInfoColumns || 1) as 1 | 2 | 3;

  // Handle form submission to Google Sheet
  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (!settings?.googleSheetUrl) {
      message.error('Chưa cấu hình Google Sheet URL');
      return;
    }

    setSubmitting(true);

    try {
      const formData = new FormData(e.currentTarget);
      const data: Record<string, string> = {};
      
      // Collect form data
      formFields.forEach((field) => {
        const value = formData.get(field.name) as string;
        if (value) {
          data[field.label] = value;
        }
      });

      // Extract Google Sheet ID from URL
      // Format: https://docs.google.com/spreadsheets/d/{SHEET_ID}/edit
      const sheetUrl = settings.googleSheetUrl;
      const sheetIdMatch = sheetUrl.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
      
      if (!sheetIdMatch) {
        message.error('Google Sheet URL không hợp lệ');
        setSubmitting(false);
        return;
      }

      const sheetId = sheetIdMatch[1];
      const tabName = settings.googleSheetTabName || 'Sheet1';

      // Send data to backend API to save to Google Sheet
      const response = await fetch('/api/contact/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          sheetId,
          tabName,
          data,
        }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        message.success(result.message || 'Gửi tin nhắn thành công!');
        (e.target as HTMLFormElement).reset();
      } else {
        // Show error message
        let errorMsg = result.message || 'Có lỗi xảy ra khi gửi tin nhắn';
        
        // If there are instructions, show them in console and a more detailed message
        if (result.instructions && Array.isArray(result.instructions)) {
          console.error('Hướng dẫn cấu hình Google Sheets:', result.instructions);
          errorMsg += '\n\nVui lòng kiểm tra console để xem hướng dẫn chi tiết.';
        }
        
        message.error(errorMsg);
      }
    } catch (err) {
      console.error('Error submitting form:', err);
      message.error('Có lỗi xảy ra khi gửi tin nhắn');
    } finally {
      setSubmitting(false);
    }
  };


  // Render form field based on type
  const renderFormField = (field: ContactFormField) => {
    const commonProps = {
      name: field.name,
      placeholder: field.placeholder || '',
      required: field.required !== false,
      className: "w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors",
    };

    switch (field.type) {
      case 'textarea':
        return (
          <textarea
            {...commonProps}
            rows={6}
            maxLength={field.validation?.maxLength}
            minLength={field.validation?.minLength}
          />
        );
      case 'email':
        return (
          <input
            type="email"
            {...commonProps}
            maxLength={field.validation?.maxLength}
            minLength={field.validation?.minLength}
          />
        );
      case 'tel':
        return (
          <input
            type="tel"
            {...commonProps}
            maxLength={field.validation?.maxLength}
            minLength={field.validation?.minLength}
          />
        );
      case 'number':
        return (
          <input
            type="number"
            {...commonProps}
            max={field.validation?.maxLength}
            min={field.validation?.minLength}
          />
        );
      case 'select':
        return (
          <select {...commonProps}>
            <option value="">{field.placeholder || 'Chọn...'}</option>
            {(field.options || []).map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        );
      default:
        return (
          <input
            type="text"
            {...commonProps}
            maxLength={field.validation?.maxLength}
            minLength={field.validation?.minLength}
          />
        );
    }
  };

  // Group form fields into rows (2 columns for text/email/tel, full width for textarea)
  const getFormFieldLayout = (field: ContactFormField): 'full' | 'half' => {
    return field.type === 'textarea' ? 'full' : 'half';
  };

  const halfWidthFields: ContactFormField[] = [];
  const fullWidthFields: ContactFormField[] = [];

  formFields.forEach(field => {
    if (getFormFieldLayout(field) === 'half') {
      halfWidthFields.push(field);
    } else {
      fullWidthFields.push(field);
    }
  });

  return (
    <section id="contact" className="py-16 bg-white scroll-mt-20">
      <SectionHeader
        title={settings.title || 'Liên Hệ'}
        description={settings.description}
      />

      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* THÔNG TIN LIÊN HỆ */}
          {settings.showContactInfo !== false && contactInfo.length > 0 && (
            <div className={settings.showForm !== false && formFields.length > 0 ? "lg:w-1/3" : "lg:w-full"}>
              <StaggerContainer>
                <Grid columns={contactInfoColumns} gap="md">
                  {contactInfo.map((info) => (
                    <StaggerItem key={info.id}>
                      <ContactInfoCard info={info} />
                    </StaggerItem>
                  ))}
                </Grid>
              </StaggerContainer>
            </div>
          )}

          {/* FORM LIÊN HỆ */}
          {settings.showForm !== false && formFields.length > 0 && (
            <div className={settings.showContactInfo !== false && contactInfo.length > 0 ? "lg:w-2/3" : "lg:w-full"}>
              <Reveal width="100%" delay={0.4}>
                <Card padding="lg">
                  <form onSubmit={handleFormSubmit}>
                    {/* Half-width fields in grid */}
                    {halfWidthFields.length > 0 && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        {halfWidthFields.map((field) => (
                          <div key={field.id}>
                            {renderFormField(field)}
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Full-width fields */}
                    {fullWidthFields.map((field) => (
                      <div key={field.id} className="mb-4">
                        {renderFormField(field)}
                      </div>
                    ))}

                    <div className="text-center">
                      <Button
                        type="submit"
                        variant="gradient"
                        disabled={submitting}
                        size="lg"
                      >
                        {submitting ? 'Đang gửi...' : (settings.submitButtonText || 'Gửi Tin Nhắn')}
                      </Button>
                    </div>
                  </form>
                </Card>
              </Reveal>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Contact;
