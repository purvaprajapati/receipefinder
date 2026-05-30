import { createContext, useState, useEffect, useContext } from 'react';
import { useToast } from './ToastContext';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  // Load user from localStorage or cookie simulation
  useEffect(() => {
    const activeSession = localStorage.getItem('activeUser');
    if (activeSession) {
      setUser(JSON.parse(activeSession));
    }
    setLoading(false);
  }, []);

  const signup = (email, password, username) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    // Check if user already exists
    if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) {
      showToast('An account with this email already exists', 'error');
      return false;
    }

    const newUser = {
      id: 'usr_' + Math.random().toString(36).substr(2, 9),
      email,
      password, // In a real app this would be hashed
      username,
      bio: 'Chef enthusiast! Passionate about trying new cuisines.',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
      preferences: {
        diets: [],
        cuisines: [],
        difficulty: 'medium',
        notifications: true
      },
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    // Auto-login after signup
    setUser(newUser);
    localStorage.setItem('activeUser', JSON.stringify(newUser));
    showToast(`Welcome to Recipe Finder, ${username}!`, 'success');
    return true;
  };

  const login = (email, password, rememberMe) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const matchedUser = users.find(
      u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );

    if (!matchedUser) {
      showToast('Invalid email or password', 'error');
      return false;
    }

    setUser(matchedUser);
    
    if (rememberMe) {
      localStorage.setItem('activeUser', JSON.stringify(matchedUser));
    } else {
      sessionStorage.setItem('activeUser', JSON.stringify(matchedUser));
    }

    showToast(`Welcome back, ${matchedUser.username}!`, 'success');
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('activeUser');
    sessionStorage.removeItem('activeUser');
    showToast('Logged out successfully', 'info');
  };

  const forgotPassword = (email) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const matchedUser = users.find(u => u.email.toLowerCase() === email.toLowerCase());

    if (!matchedUser) {
      showToast('No account registered with this email', 'error');
      return false;
    }

    showToast('Password reset link sent to your email address', 'success');
    return true;
  };

  const updateProfile = (updatedProfile) => {
    if (!user) return false;

    const updatedUser = { ...user, ...updatedProfile };
    setUser(updatedUser);

    // Update active session
    if (localStorage.getItem('activeUser')) {
      localStorage.setItem('activeUser', JSON.stringify(updatedUser));
    } else {
      sessionStorage.setItem('activeUser', JSON.stringify(updatedUser));
    }

    // Update registered user record
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const updatedUsers = users.map(u => u.id === user.id ? updatedUser : u);
    localStorage.setItem('users', JSON.stringify(updatedUsers));

    showToast('Profile updated successfully', 'success');
    return true;
  };

  return (
    <AuthContext.Provider value={{ user, loading, signup, login, logout, forgotPassword, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
