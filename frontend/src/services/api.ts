const API_BASE = '/api';

export const api = {
  async listContainers(showAll: boolean = true): Promise<any[]> {
    const res = await fetch(`${API_BASE}/containers?showAll=${showAll}`);
    if (!res.ok) throw new Error('Failed to list containers');
    return res.json();
  },

  async startContainer(id: string): Promise<void> {
    const res = await fetch(`${API_BASE}/containers/${id}/start`, { method: 'POST' });
    if (!res.ok) throw new Error('Failed to start container');
  },

  async stopContainer(id: string): Promise<void> {
    const res = await fetch(`${API_BASE}/containers/${id}/stop`, { method: 'POST' });
    if (!res.ok) throw new Error('Failed to stop container');
  },

  async deleteContainer(id: string): Promise<void> {
    const res = await fetch(`${API_BASE}/containers/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Failed to delete container');
  },

  async createContainer(imageName: string): Promise<void> {
    const res = await fetch(`${API_BASE}/containers?imageName=${encodeURIComponent(imageName)}`, { 
      method: 'POST' 
    });
    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      throw new Error(errorData.message || 'Failed to create container');
    }
  },

  async listImages(): Promise<any[]> {
    const res = await fetch(`${API_BASE}/images`);
    if (!res.ok) throw new Error('Failed to list images');
    return res.json();
  }
};
