export interface User {
  id: number | string;
  username: string;
  email?: string;
  displayName?: string;
  role: 'user' | 'artist' | 'admin';
  balance?: string | number;
  avatarUrl?: string;
  bannerUrl?: string;
  bio?: string;
  createdAt?: string;
}

export interface AuthResponse {
  success: boolean;
  message?: string;
  token?: string;
  user?: User;
  errors?: string[];
}

export interface ContactMessage {
  id: number | string;
  senderId: number | string;
  recipientId: number | string;
  senderUsername: string;
  senderDisplayName: string;
  senderAvatarUrl?: string;
  recipientUsername: string;
  recipientDisplayName: string;
  message: string;
  createdAt: string;
}

const TOKEN_KEY = 'beatex_auth_token';
const USER_KEY = 'beatex_user_data';
const API_BASE_URL = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

const apiUrl = (path: string) => {
  if (import.meta.env.PROD && !API_BASE_URL) {
    throw new Error('VITE_API_URL is missing from the production build.');
  }
  return `${API_BASE_URL}${path}`;
};

const normalizeUser = (user: Record<string, unknown>): User => ({
  id: user.id as number | string,
  username: String(user.username || ''),
  email: typeof user.email === 'string' ? user.email : undefined,
  displayName: String(user.displayName ?? user.display_name ?? user.username ?? ''),
  role: (user.role as User['role']) || 'user',
  balance: (user.balance as string | number | undefined) ?? 0,
  avatarUrl: (user.avatarUrl ?? user.avatar_url) as string | undefined,
  bannerUrl: (user.bannerUrl ?? user.banner_url) as string | undefined,
  bio: (user.bio as string | undefined) ?? '',
  createdAt: (user.createdAt ?? user.created_at) as string | undefined
});

export const authService = {
  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  },

  getUser(): User | null {
    const raw = localStorage.getItem(USER_KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch {
      return null;
    }
  },

  isAuthenticated(): boolean {
    return !!this.getToken();
  },

  setSession(token: string, user: User) {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  },

  clearSession() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  },

  async register(data: { username: string; email: string; password: string; role?: string }): Promise<AuthResponse> {
    const response = await fetch(apiUrl('/api/auth/register'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });

    const resData = await response.json();
    if (response.ok && resData.token && resData.user) {
      this.setSession(resData.token, resData.user);
    }
    return resData;
  },

  async login(data: { identifier: string; password: string }): Promise<AuthResponse> {
    const response = await fetch(apiUrl('/api/auth/login'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });

    const resData = await response.json();
    if (response.ok && resData.token && resData.user) {
      this.setSession(resData.token, resData.user);
    }
    return resData;
  },

  async getMe(): Promise<User | null> {
    const token = this.getToken();
    if (!token) return null;

    try {
      const response = await fetch(apiUrl('/api/auth/me'), {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (!response.ok) {
        if (response.status === 401) {
          this.clearSession();
        }
        return null;
      }

      const data = await response.json();
      if (data.success && data.user) {
        const user = normalizeUser(data.user);
        localStorage.setItem(USER_KEY, JSON.stringify(user));
        return user;
      }
      return null;
    } catch {
      return null;
    }
  },

  async getProfile(id: string | number): Promise<User> {
    const response = await fetch(apiUrl(`/api/users/${encodeURIComponent(String(id))}`));
    const data = await response.json();
    if (!response.ok || !data.success || !data.user) {
      throw new Error(data.message || 'Не удалось загрузить профиль.');
    }
    return normalizeUser(data.user);
  },

  async searchUsers(search = '', limit = 24): Promise<User[]> {
    const params = new URLSearchParams({ search, limit: String(limit) });
    const response = await fetch(apiUrl(`/api/users?${params.toString()}`));
    const data = await response.json();
    if (!response.ok || !data.success || !Array.isArray(data.users)) {
      throw new Error(data.message || 'Не удалось загрузить пользователей.');
    }
    return data.users.map((user: Record<string, unknown>) => normalizeUser(user));
  },

  async sendContactMessage(recipientId: string | number, message: string): Promise<{ success: boolean; message?: string }> {
    const token = this.getToken();
    if (!token) return { success: false, message: 'Войдите, чтобы отправить сообщение.' };
    const response = await fetch(apiUrl('/api/users/messages'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ recipientId, message })
    });
    const data = await response.json();
    return { success: Boolean(response.ok && data.success), message: data.message };
  },

  async getContactMessages(): Promise<ContactMessage[]> {
    const token = this.getToken();
    if (!token) throw new Error('Войдите, чтобы открыть сообщения.');
    const response = await fetch(apiUrl('/api/users/messages'), {
      headers: { Authorization: `Bearer ${token}` }
    });
    const data = await response.json();
    if (!response.ok || !data.success || !Array.isArray(data.messages)) {
      throw new Error(data.message || 'Не удалось загрузить сообщения.');
    }
    return data.messages.map((item: Record<string, unknown>) => ({
      id: item.id as number | string,
      senderId: (item.senderId ?? item.sender_id) as number | string,
      recipientId: (item.recipientId ?? item.recipient_id) as number | string,
      senderUsername: String(item.senderUsername ?? item.sender_username ?? ''),
      senderDisplayName: String(item.senderDisplayName ?? item.sender_display_name ?? ''),
      senderAvatarUrl: (item.senderAvatarUrl ?? item.sender_avatar_url) as string | undefined,
      recipientUsername: String(item.recipientUsername ?? item.recipient_username ?? ''),
      recipientDisplayName: String(item.recipientDisplayName ?? item.recipient_display_name ?? ''),
      message: String(item.message ?? ''),
      createdAt: String(item.createdAt ?? item.created_at ?? '')
    }));
  },

  async updateProfile(profile: Pick<User, 'displayName' | 'bio' | 'avatarUrl' | 'bannerUrl'>): Promise<AuthResponse> {
    const token = this.getToken();
    if (!token) return { success: false, message: 'Войдите, чтобы редактировать профиль.' };

    const response = await fetch(apiUrl('/api/users/profile'), {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(profile)
    });
    const data = await response.json();
    if (response.ok && data.success && data.user) {
      const user = normalizeUser(data.user);
      this.setSession(token, user);
      return { ...data, user };
    }
    return data;
  },

  async logout(): Promise<void> {
    try {
      const token = this.getToken();
      if (token) {
        await fetch(apiUrl('/api/auth/logout'), {
          method: 'POST',
          headers: { 'Authorization': `Bearer ${token}` }
        }).catch(() => {});
      }
    } finally {
      this.clearSession();
    }
  },

  async forgotPassword(email: string): Promise<{ success: boolean; message: string }> {
    const response = await fetch(apiUrl('/api/auth/forgot-password'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email })
    });
    return response.json();
  },

  async resetPassword(token: string, newPassword: string): Promise<{ success: boolean; message: string }> {
    const response = await fetch(apiUrl('/api/auth/reset-password'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token, newPassword })
    });
    return response.json();
  }
};
