import React, { useEffect, useState, useCallback } from "react";
import {
  Card,
  Form,
  Input,
  Switch,
  Button,
  Slider,
  Row,
  Col,
  Divider,
  Typography,
  ColorPicker,
  Image,
  Space,
  Tooltip,
  Upload,
  Modal,
} from "antd";
import { notifyCustom } from "../../../../components/notificationsCustom";
import { SaveOutlined, ReloadOutlined, PictureOutlined, UploadOutlined } from "@ant-design/icons";
import type { BannerSettings } from "../../../../types/banner";
import { getBannerSettings, saveBannerSettings, uploadImage } from "../../../../services/bannerApi";
import Cropper, { Area } from 'react-easy-crop';
import getCroppedImg from '../../../../utils/cropImage';
import type { RcFile } from 'antd/es/upload';

import { 
  PlusOutlined, 
  DeleteOutlined, 
  EditOutlined, 
  ArrowUpOutlined, 
  ArrowDownOutlined 
} from "@ant-design/icons";

const { Title, Text } = Typography;

const AVAILABLE_IMAGES = [
  '/assets/img/hero-bg.jpg',
  '/assets/img/cta-bg.jpg',
  '/assets/img/services.jpg',
  '/assets/img/about.jpg',
];

const BannerSettingsPage: React.FC = () => {
  const [form] = Form.useForm<BannerSettings>();
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  
  // Watch background image for preview
  const backgroundImage = Form.useWatch('backgroundImage', form);

  // Crop state
  const [crop, setCrop] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [zoom, setZoom] = useState<number>(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [uploading, setUploading] = useState<boolean>(false);
  // Track which slide is being edited (null = global background)
  const [editingSlideName, setEditingSlideName] = useState<number | null>(null);

  const onCropComplete = useCallback((croppedArea: Area, croppedAreaPixelsParam: Area) => {
    setCroppedAreaPixels(croppedAreaPixelsParam);
  }, []);

  const onFileChange = (file: RcFile, slideName: number | null = null) => {
    setEditingSlideName(slideName);
    const reader = new FileReader();
    reader.addEventListener('load', () => {
      setImageSrc(reader.result as string);
      setIsModalOpen(true);
    });
    reader.readAsDataURL(file);
    return false; // Prevent upload
  };

  const handleSaveCrop = async () => {
    if (!imageSrc || !croppedAreaPixels) return;
    
    setUploading(true);
    try {
      const croppedImageBlob = await getCroppedImg(imageSrc, croppedAreaPixels);
      if (croppedImageBlob) {
        const file = new File([croppedImageBlob], "banner-bg.jpg", { type: "image/jpeg" });
        const url = await uploadImage(file);
        if (url) {
          if (editingSlideName !== null) {
            // Update specific slide
            const currentSlides = form.getFieldValue('slides');
            // We use setFieldsValue with array path to update specific item
            // Note: 'editingSlideName' corresponds to the field 'name' (index) in Form.List
            form.setFieldValue(['slides', editingSlideName, 'backgroundImage'], url);
          } else {
            // Update global background
            form.setFieldValue('backgroundImage', url);
          }
          
          setIsModalOpen(false);
          setImageSrc(null);
          setEditingSlideName(null);
          notifyCustom("success", { title: "Image uploaded successfully" });
        } else {
          notifyCustom("error", { title: "Failed to upload image" });
        }
      }
    } catch (e) {
      console.error(e);
      notifyCustom("error", { title: "Error cropping image" });
    } finally {
      setUploading(false);
    }
  };

  const fetchSettings = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getBannerSettings();

      if (data) {
        // Data migration / Normalization
        let slides = data.slides || [];
        if (slides.length === 0 && (data.title || data.backgroundImage)) {
          // Convert legacy single-banner data to first slide
          slides = [{
            id: 'legacy-slide-1',
            title: data.title || '',
            description: data.description || '',
            backgroundImage: data.backgroundImage || '',
            cta: data.cta
          }];
        }

        form.setFieldsValue({
          ...data,
          slides,
          overlay: {
            enabled: data.overlay?.enabled ?? true,
            opacity: data.overlay?.opacity ?? 0.85,
            fromColor: data.overlay?.fromColor || "#1E3A8A",
            toColor: data.overlay?.toColor || "#115E59",
          },
          // Legacy fields can be ignored or kept as global defaults if needed, 
          // but form will primarily drive from 'slides'
        });
      } else {
        // không có dữ liệu thì dùng default
        form.resetFields();
      }
    } catch (error) {
      console.error(error);
      notifyCustom("error", { title: "Không thể tải cài đặt banner" });
    } finally {
      setLoading(false);
    }
  }, [form]);

  useEffect(() => {
    fetchSettings();
  }, [fetchSettings]);

  const onFinish = async (values: BannerSettings) => {
    setSaving(true);
    try {
      // Validate thêm một chút trước khi gửi
      // Validation logic is now handled by Form.Item rules in the slides list
      // or we can iterate over values.slides to validate here if needed.

      // helper: convert ColorPicker value (object) or string to hex string
      const resolveColorToHex = (c: unknown): string => {
        if (c === null || c === undefined) return "";
        if (typeof c === "string") return c;
        if (typeof c === "object") {
          const obj = c as Record<string, unknown>;
          const toHex = obj["toHexString"];
          if (typeof toHex === "function") return (toHex as () => string)();
          const hex = obj["hex"];
          if (typeof hex === "string") return hex;
          if (typeof obj.toString === "function") return obj.toString();
        }
        return String(c);
      };

      const v = values as unknown as { overlay?: { fromColor?: unknown; toColor?: unknown } };

      const formattedValues: BannerSettings = {
        ...values,
        overlay: {
          ...values.overlay,
          fromColor: resolveColorToHex(v.overlay?.fromColor),
          toColor: resolveColorToHex(v.overlay?.toColor),
        },
      };

      const result = await saveBannerSettings(formattedValues);
      if (result) {
        notifyCustom("success", { title: "Lưu cài đặt banner thành công" });
        
        // Broadcast the updated settings so other pages (e.g. Home) can update immediately
        try {
          const channel = new BroadcastChannel('app_settings_channel');
          channel.postMessage('banner-updated');
          channel.close();

          window.dispatchEvent(
            new CustomEvent("bannerSettingsUpdated", { detail: result })
          );
        } catch {
          // ignore in non-browser environments
        }

        form.setFieldsValue(result);
        // Fetch lại trang để đảm bảo dữ liệu mới nhất
        await fetchSettings();
      } else {
        notifyCustom("error", { title: "Không thể lưu cài đặt banner" });
      }
    } catch (error) {
      console.error(error);
      notifyCustom("error", { title: "Có lỗi xảy ra khi lưu dữ liệu" });
    } finally {
      setSaving(false);
    }
  };

  return (
    // KHÔNG bọc AdminLayout ở đây nữa để tránh layout lồng nhau
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <Title level={2} style={{ margin: 0 }}>
          Banner Settings
        </Title>
        <div className="space-x-2">
          <Button
            icon={<ReloadOutlined />}
            onClick={fetchSettings}
            loading={loading}
          >
            Refresh
          </Button>
          <Button
            type="primary"
            icon={<SaveOutlined />}
            onClick={() => form.submit()}
            loading={saving}
          >
            Save Changes
          </Button>
        </div>
      </div>

      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        initialValues={{
          overlay: {
            enabled: true,
            opacity: 0.85,
            fromColor: "#1E3A8A",
            toColor: "#115E59",
          },
          slides: [
            {
              id: '1',
              title: '',
              description: '',
              backgroundImage: '',
              cta: { visible: true, label: '', link: '' }
            }
          ]
        }}
      >
        <Row gutter={24}>
          {/* LEFT COLUMN: CONTENT + CTA */}
          <Col span={16}>
            {/* SLIDES MANAGEMENT */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-4">
                <Title level={4} style={{ margin: 0 }}>Slides</Title>
                <Button 
                  type="dashed" 
                  onClick={() => {
                    const slides = form.getFieldValue('slides') || [];
                    const newId = crypto.randomUUID();
                    form.setFieldsValue({
                      slides: [
                        ...slides, 
                        { 
                          id: newId, 
                          title: 'New Slide', 
                          description: '', 
                          backgroundImage: '/assets/img/hero-bg.jpg',
                          cta: { visible: true, label: 'Learn More', link: '#contact' } 
                        }
                      ]
                    });
                  }} 
                  icon={<PlusOutlined />}
                >
                  Add Slide
                </Button>
              </div>

              <Form.List name="slides">
                {(fields, { add, remove, move }) => (
                  <div className="flex flex-col gap-4">
                    {fields.map(({ key, name, ...restField }, index) => (
                      <Card 
                        key={key} 
                        size="small"
                        title={`Slide ${index + 1}`} 
                        extra={
                          <Space>
                            <Button 
                              type="text" 
                              icon={<ArrowUpOutlined />} 
                              disabled={index === 0}
                              onClick={() => move(index, index - 1)}
                            />
                            <Button 
                              type="text" 
                              icon={<ArrowDownOutlined />} 
                              disabled={index === fields.length - 1}
                              onClick={() => move(index, index + 1)}
                            />
                            <Button 
                              type="text" 
                              danger 
                              icon={<DeleteOutlined />} 
                              onClick={() => remove(name)}
                            />
                          </Space>
                        }
                      >
                        {/* Slide Content */}
                        <Form.Item
                          {...restField}
                          label="Title"
                          required
                          style={{ marginBottom: 0 }}
                        >
                          <Space.Compact style={{ width: '100%' }}>
                            <Form.Item
                              {...restField}
                              name={[name, 'title']}
                              noStyle
                              rules={[{ required: true, message: 'Missing title' }]}
                            >
                              <Input placeholder="Slide Title" />
                            </Form.Item>
                            <Form.Item
                              {...restField}
                              name={[name, 'titleColor']}
                              noStyle
                              getValueFromEvent={(c) => typeof c === 'string' ? c : c.toHexString()}
                            >
                              <ColorPicker showText />
                            </Form.Item>
                          </Space.Compact>
                        </Form.Item>
                        
                        <Form.Item
                          {...restField}
                          label="Description"
                          style={{ marginTop: 16 }}
                        >
                          <Space.Compact style={{ width: '100%' }} direction="vertical">
                             <Form.Item
                                {...restField}
                                name={[name, 'description']}
                                noStyle
                              >
                                <Input.TextArea rows={2} placeholder="Slide Description" />
                             </Form.Item>
                             <div className="flex items-center gap-2 mt-2">
                                <span className="text-gray-500 text-sm">Text Color:</span>
                                <Form.Item
                                  {...restField}
                                  name={[name, 'descriptionColor']}
                                  noStyle
                                  getValueFromEvent={(c) => typeof c === 'string' ? c : c.toHexString()}
                                >
                                  <ColorPicker showText />
                                </Form.Item>
                             </div>
                          </Space.Compact>
                        </Form.Item>

                        {/* Slide Background Image */}
                        <Form.Item
                          {...restField}
                          label="Background Image URL"
                          required
                          tooltip="Upload an image or enter a URL"
                        >
                          <Space.Compact style={{ width: '100%' }}>
                             <Form.Item
                                {...restField}
                                name={[name, 'backgroundImage']}
                                noStyle
                                rules={[{ required: true, message: 'Missing image' }]}
                              >
                                <Input placeholder="/assets/img/..." />
                             </Form.Item>
                             <Upload 
                                beforeUpload={(file) => onFileChange(file, name)} 
                                showUploadList={false}
                                accept="image/*"
                              >
                                <Button icon={<UploadOutlined />}>Upload</Button>
                              </Upload>
                          </Space.Compact>
                          
                          {/* Slide Image Preview */}
                          <Form.Item
                            shouldUpdate={(prev, curr) => {
                              const prevSlides = prev.slides || [];
                              const currSlides = curr.slides || [];
                              return prevSlides[name]?.backgroundImage !== currSlides[name]?.backgroundImage;
                            }}
                            noStyle
                          >
                            {({ getFieldValue }) => {
                              const bgUrl = getFieldValue(['slides', name, 'backgroundImage']);
                              return bgUrl ? (
                                <div className="mt-2 rounded-lg overflow-hidden border border-gray-200" style={{ height: 120, width: 200 }}>
                                  <Image
                                    src={bgUrl}
                                    alt="Slide Preview"
                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                    height={120}
                                    width="100%"
                                    fallback="/assets/img/hero-bg.jpg"
                                  />
                                </div>
                              ) : null;
                            }}
                          </Form.Item>
                        </Form.Item>

                        {/* Slide CTA */}
                        <Row gutter={16}>
                          <Col span={8}>
                             <Form.Item
                              {...restField}
                              name={[name, 'cta', 'visible']}
                              label="Show CTA"
                              valuePropName="checked"
                            >
                              <Switch />
                            </Form.Item>
                          </Col>
                          <Col span={8}>
                            <Form.Item
                              {...restField}
                              name={[name, 'cta', 'label']}
                              label="Label"
                            >
                              <Input placeholder="Get Started" />
                            </Form.Item>
                          </Col>
                          <Col span={8}>
                            <Form.Item
                              {...restField}
                              name={[name, 'cta', 'link']}
                              label="Link"
                            >
                              <Input placeholder="#contact" />
                            </Form.Item>
                          </Col>
                        </Row>
                      </Card>
                    ))}
                  </div>
                )}
              </Form.List>
            </div>
          </Col>

          {/* RIGHT COLUMN: BACKGROUND + OVERLAY */}
          <Col span={8}>
            <Card title="Background & Overlay" className="mb-6">
              <Form.Item
                label="Background Image"
                required
                tooltip="Enter a URL or select from the gallery below"
              >
                <Form.Item
                  name="backgroundImage"
                  noStyle
                  rules={[
                    { required: true, message: "Please enter image URL" },
                    {
                      type: "string",
                      max: 255,
                      message: "URL is too long",
                    },
                  ]}
                >
                  <Input 
                    placeholder="/assets/img/hero-bg.jpg" 
                    prefix={<PictureOutlined />} 
                    allowClear
                    addonAfter={
                      <Upload 
                        beforeUpload={(file) => onFileChange(file, null)} 
                        showUploadList={false}
                        accept="image/*"
                      >
                        <Tooltip title="Upload Image">
                            <UploadOutlined className="cursor-pointer hover:text-blue-500" />
                        </Tooltip>
                      </Upload>
                    }
                  />
                </Form.Item>

                {/* Preview */}
                {backgroundImage && (
                  <div className="mt-4 mb-4">
                    <Text type="secondary" className="block mb-2">Preview:</Text>
                    <div className="relative rounded-lg overflow-hidden border border-gray-200" style={{ height: 150 }}>
                      <Image
                        src={backgroundImage}
                        alt="Banner Preview"
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        height={150}
                        width="100%"
                        fallback="/assets/img/hero-bg.jpg"
                      />
                    </div>
                  </div>
                )}

                {/* Gallery */}
                <div className="mt-4">
                  <Text type="secondary" className="block mb-2">Quick Select:</Text>
                  <Space wrap>
                    {AVAILABLE_IMAGES.map((img) => (
                      <Tooltip title={img} key={img}>
                        <div 
                          className={`cursor-pointer rounded overflow-hidden border-2 transition-all ${backgroundImage === img ? 'border-blue-500 ring-2 ring-blue-200' : 'border-gray-200 hover:border-blue-300'}`}
                          onClick={() => form.setFieldValue('backgroundImage', img)}
                          style={{ width: 60, height: 40 }}
                        >
                          <img 
                            src={img} 
                            alt={img} 
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                          />
                        </div>
                      </Tooltip>
                    ))}
                  </Space>
                </div>
              </Form.Item>

              <Divider>Overlay Settings</Divider>

              <Form.Item
                name={["overlay", "enabled"]}
                label="Enable Overlay"
                valuePropName="checked"
              >
                <Switch />
              </Form.Item>

              <Form.Item
                name={["overlay", "fromColor"]}
                label="Gradient Start Color"
              >
                <ColorPicker showText />
              </Form.Item>

              <Form.Item
                name={["overlay", "toColor"]}
                label="Gradient End Color"
              >
                <ColorPicker showText />
              </Form.Item>

              <Form.Item
                name={["overlay", "opacity"]}
                label={
                  <div className="flex justify-between">
                    <span>Opacity</span>
                    <Text type="secondary" style={{ fontSize: 12 }}>
                      Higher = darker overlay
                    </Text>
                  </div>
                }
              >
                <Slider
                  min={0}
                  max={1}
                  step={0.05}
                  marks={{ 0: "0%", 0.5: "50%", 1: "100%" }}
                  tooltip={{ formatter: (v) => `${Math.round((v ?? 0) * 100)}%` }}
                />
              </Form.Item>
            </Card>
          </Col>
        </Row>
      </Form>

      <Modal
        title="Crop Image"
        open={isModalOpen}
        onOk={handleSaveCrop}
        onCancel={() => {
            setIsModalOpen(false);
            setImageSrc(null);
        }}
        confirmLoading={uploading}
        width={800}
        destroyOnClose
      >
        <div className="relative w-full h-[400px]">
          <Cropper
            image={imageSrc || ''}
            crop={crop}
            zoom={zoom}
            aspect={16 / 9}
            onCropChange={setCrop}
            onCropComplete={onCropComplete}
            onZoomChange={setZoom}
          />
        </div>
        <div className="mt-4">
            <Text>Zoom</Text>
            <Slider
                min={1}
                max={3}
                step={0.1}
                value={zoom}
                onChange={(value) => setZoom(value)}
            />
        </div>
      </Modal>
    </div>
  );
};

export default BannerSettingsPage;
