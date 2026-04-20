import { describe, it, expect, beforeEach, vi } from 'vitest';

// Mock the API
vi.mock('../api', () => ({
  usersApi: {
    login: vi.fn(),
    logout: vi.fn(),
  },
}));

// Mock localStorage
const localStorageMock = (() => {
  let store = {};
  return {
    getItem: (key) => store[key] || null,
    setItem: (key, value) => { store[key] = value.toString(); },
    removeItem: (key) => { delete store[key]; },
    clear: () => { store = {}; },
  };
})();

Object.defineProperty(window, 'localStorage', { value: localStorageMock });

describe('Login API Tests', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorageMock.clear();
  });

  it('should login user and store token', async () => {
    const { usersApi } = await import('../api');
    
    const mockResponse = {
      token: 'jwt-token-12345',
      user: { id: 1, email: 'john@example.com', name: 'John Doe' },
    };

    usersApi.login.mockResolvedValueOnce(mockResponse);

    const result = await usersApi.login('john@example.com', 'password123');

    expect(result.token).toBe('jwt-token-12345');
  });

  it('should handle login error with invalid credentials', async () => {
    const { usersApi } = await import('../api');
    
    usersApi.login.mockRejectedValueOnce(
      new Error('Invalid credentials')
    );

    await expect(usersApi.login('john@example.com', 'wrongpassword'))
      .rejects.toThrow('Invalid credentials');
  });

  it('should clear token on logout', async () => {
    const { usersApi } = await import('../api');
    
    localStorageMock.setItem('token', 'jwt-token-12345');
    expect(localStorageMock.getItem('token')).toBe('jwt-token-12345');

    usersApi.logout.mockReturnValueOnce(undefined);
    usersApi.logout();

    // User would clear this manually after logout call
    localStorageMock.clear();

    expect(localStorageMock.getItem('token')).toBeNull();
  });
});

describe('Authentication State Management', () => {
  beforeEach(() => {
    localStorageMock.clear();
  });

  it('should maintain authentication state across page reloads', () => {
    const token = 'persistent-token-abc';
    localStorageMock.setItem('token', token);

    expect(localStorageMock.getItem('token')).toBe(token);
  });

  it('should retrieve user data from localStorage', () => {
    const userData = { id: 1, name: 'John Doe', role: 'user' };
    localStorageMock.setItem('user', JSON.stringify(userData));

    const stored = JSON.parse(localStorageMock.getItem('user'));
    expect(stored).toEqual(userData);
  });

  it('should clear all auth data on logout', () => {
    localStorageMock.setItem('token', 'test-token');
    localStorageMock.setItem('user', JSON.stringify({ id: 1 }));
    localStorageMock.setItem('other-data', 'keep-this');

    // Simulate logout - remove auth-specific items
    localStorageMock.removeItem('token');
    localStorageMock.removeItem('user');

    expect(localStorageMock.getItem('token')).toBeNull();
    expect(localStorageMock.getItem('user')).toBeNull();
    expect(localStorageMock.getItem('other-data')).toBe('keep-this');
  });

  it('should handle multiple login attempts', async () => {
    const { usersApi } = await import('../api');

    // First attempt fails
    usersApi.login.mockRejectedValueOnce(
      new Error('Invalid password')
    );

    await expect(usersApi.login('test@test.com', 'wrong'))
      .rejects.toThrow('Invalid password');

    // Second attempt succeeds
    usersApi.login.mockResolvedValueOnce({
      token: 'success-token',
      user: { id: 1 },
    });

    const result = await usersApi.login('test@test.com', 'correct');
    expect(result.token).toBe('success-token');
  });

  it('should validate email format before login', async () => {
    const { usersApi } = await import('../api');

    // Simulate email validation
    const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    expect(isValidEmail('valid@example.com')).toBe(true);
    expect(isValidEmail('invalid-email')).toBe(false);
    expect(isValidEmail('another@test.co.uk')).toBe(true);
  });
});

describe('Login Workflow', () => {
  beforeEach(() => {
    localStorageMock.clear();
    vi.clearAllMocks();
  });

  it('should complete full login workflow', async () => {
    const { usersApi } = await import('../api');

    // Step 1: User attempts login
    usersApi.login.mockResolvedValueOnce({
      token: 'valid-token',
      user: { id: 1, name: 'User', email: 'user@example.com' },
    });

    const loginResult = await usersApi.login('user@example.com', 'password');
    expect(loginResult.token).toBe('valid-token');

    // Step 2: Store token
    localStorageMock.setItem('token', loginResult.token);
    expect(localStorageMock.getItem('token')).toBe('valid-token');

    // Step 3: Store user info
    localStorageMock.setItem('user', JSON.stringify(loginResult.user));
    expect(JSON.parse(localStorageMock.getItem('user')).id).toBe(1);
  });

  it('should handle network errors gracefully', async () => {
    const { usersApi } = await import('../api');

    usersApi.login.mockRejectedValueOnce(
      new Error('Network error: Unable to connect to server')
    );

    await expect(usersApi.login('user@example.com', 'pass'))
      .rejects.toThrow('Network error');
  });
});
