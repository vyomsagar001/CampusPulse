import type { User } from '@/types';

const API_URL = 'http://localhost:5000/api/users';

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  studentId: string;
  department: string;
  year: number;
  interests: string[];
  skills: string[];
}

export const authApi = {
  async register(data: RegisterData): Promise<{ token: string; user: User }> {
    const response = await fetch(`${API_URL}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: data.name,
        email: data.email,
        password: data.password,
        studentId: data.studentId,
        academic: { department: data.department, year: data.year },
        interests: data.interests,
        skills: data.skills,
      }),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.message || 'Registration failed');
    return { token: result.token, user: result.user };
  },

  async googleLogin(credential: string): Promise<{ token: string; user: User }> {
    const response = await fetch(`${API_URL}/google`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ credential }),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Google login failed');
    return { token: data.token, user: data.user };
  },

  async login(email: string, password: string): Promise<{ token: string; user: User }> {
    const response = await fetch(`${API_URL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Login failed');
    return { token: data.token, user: data.user };
  },
};
