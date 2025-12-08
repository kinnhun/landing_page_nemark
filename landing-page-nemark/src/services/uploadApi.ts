import { API_BASE_URL } from '../types/api';

const API_URL = `${API_BASE_URL}/api/settings/upload`;

export const uploadImage = async (file: File): Promise<string> => {
  const formData = new FormData();
  formData.append('image', file);

  const response = await fetch(API_URL, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    throw new Error('Upload failed');
  }

  const json = await response.json();
  // The backend returns a relative path like /uploads/filename.jpg
  // We need to prepend the API_BASE_URL if it's not already absolute
  // But wait, if the frontend and backend are on different ports, we need the full URL.
  // However, usually the frontend proxies to backend or uses the full URL.
  // Let's assume API_BASE_URL is the backend URL.
  
  let url = json.data.url;
  if (url && !url.startsWith('http')) {
      url = `${API_BASE_URL}${url}`;
  }
  
  return url;
};
