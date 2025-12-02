
export const API_BASE_URL = 'http://localhost:4000/api';


export const apiFetch = async (endpoint, options = {}) => {
  const token = localStorage.getItem('accessToken');
  
  const headers = {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers,
  };

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.message || data.detail || 'Lỗi kết nối API');
    }
    
    return data;
  } catch (error) {
    throw error;
  }
};