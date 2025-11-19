// Use relative URL since Vite proxy will forward /api requests to backend
const API_BASE_URL = '/api';

// Helper function to get auth headers
const getAuthHeaders = () => {
  const token = localStorage.getItem('admin_token');
  return {
    'Content-Type': 'application/json',
    ...(token && { 'Authorization': `Bearer ${token}` })
  };
};

// Helper function to handle API responses
const handleResponse = async (response: Response) => {
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
  }
  
  if (response.status === 204) {
    return null; // No content
  }
  
  return response.json();
};

// Settings API
export const settingsApi = {
  async get() {
    const response = await fetch(`${API_BASE_URL}/settings`);
    return handleResponse(response);
  },

  async update(settings: { show_clients?: boolean; show_team?: boolean; show_team_about?: boolean }) {
    const response = await fetch(`${API_BASE_URL}/admin/settings`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(settings)
    });
    return handleResponse(response);
  }
};

// Team Members API
export const teamApi = {
  async getAll() {
    const response = await fetch(`${API_BASE_URL}/team-members`);
    return handleResponse(response);
  },

  async create(teamMember: { name: string; position: string; bio: string; photo: string }) {
    const response = await fetch(`${API_BASE_URL}/admin/team-members`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(teamMember)
    });
    return handleResponse(response);
  },

  async update(id: number, teamMember: { name: string; position: string; bio: string; photo: string }) {
    const response = await fetch(`${API_BASE_URL}/admin/team-members/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(teamMember)
    });
    return handleResponse(response);
  },

  async delete(id: number) {
    const response = await fetch(`${API_BASE_URL}/admin/team-members/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
    return handleResponse(response);
  }
};

// Clients API
export const clientsApi = {
  async getAll() {
    const response = await fetch(`${API_BASE_URL}/clients`);
    return handleResponse(response);
  },

  async create(client: { name: string; description: string; logo: string }) {
    const response = await fetch(`${API_BASE_URL}/admin/clients`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(client)
    });
    return handleResponse(response);
  },

  async update(id: number, client: { name: string; description: string; logo: string }) {
    const response = await fetch(`${API_BASE_URL}/admin/clients/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(client)
    });
    return handleResponse(response);
  },

  async delete(id: number) {
    const response = await fetch(`${API_BASE_URL}/admin/clients/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
    return handleResponse(response);
  }
};

// Blogs API
export const blogsApi = {
  async getAll() {
    const response = await fetch(`${API_BASE_URL}/blogs`);
    return handleResponse(response);
  },

  async create(blog: { title: string; excerpt: string; content: string; category: string; image: string; published: boolean }) {
    const response = await fetch(`${API_BASE_URL}/admin/blogs`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(blog)
    });
    return handleResponse(response);
  },

  async update(id: number, blog: { title: string; excerpt: string; content: string; category: string; image: string; published: boolean }) {
    const response = await fetch(`${API_BASE_URL}/admin/blogs/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(blog)
    });
    return handleResponse(response);
  },

  async delete(id: number) {
    const response = await fetch(`${API_BASE_URL}/admin/blogs/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
    return handleResponse(response);
  }
};

// Careers API
export const careersApi = {
  async getAll() {
    const response = await fetch(`${API_BASE_URL}/careers`);
    return handleResponse(response);
  },

  async create(career: any) {
    const response = await fetch(`${API_BASE_URL}/admin/careers`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(career)
    });
    return handleResponse(response);
  },

  async update(id: number, career: any) {
    const response = await fetch(`${API_BASE_URL}/admin/careers/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(career)
    });
    return handleResponse(response);
  },

  async delete(id: number) {
    const response = await fetch(`${API_BASE_URL}/admin/careers/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
    return handleResponse(response);
  }
};

// Auth API
export const authApi = {
  async login(username: string, password: string) {
    const response = await fetch(`${API_BASE_URL}/admin/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ username, password })
    });
    return handleResponse(response);
  }
};
