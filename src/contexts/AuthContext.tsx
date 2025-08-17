import React, { createContext, useContext, useState, useEffect } from 'react';

interface User {
  id: string;
  email: string;
  anonymousName: string;
  joinDate: string;
  streak: number;
  totalPoints: number;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  signIn: (email: string, password: string) => Promise<boolean>;
  signUp: (email: string, password: string) => Promise<boolean>;
  signOut: () => void;
  updateStreak: () => void;
  addPoints: (points: number) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock user database
const mockUsers: { [email: string]: { password: string; user: User } } = {
  'demo@glowup.com': {
    password: 'demo123',
    user: {
      id: 'user_001',
      email: 'demo@glowup.com',
      anonymousName: 'GlowMaster',
      joinDate: new Date().toISOString(),
      streak: 7,
      totalPoints: 150
    }
  }
};

const generateAnonymousName = () => {
  const adjectives = ['Glow', 'Spark', 'Shine', 'Bright', 'Radiant', 'Vibrant', 'Dynamic'];
  const nouns = ['Master', 'Seeker', 'Hero', 'Star', 'Champion', 'Guru', 'Legend'];
  return `${adjectives[Math.floor(Math.random() * adjectives.length)]}${nouns[Math.floor(Math.random() * nouns.length)]}`;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('glowUpUser');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  useEffect(() => {
    if (user) {
      localStorage.setItem('glowUpUser', JSON.stringify(user));
    } else {
      localStorage.removeItem('glowUpUser');
    }
  }, [user]);

  const signIn = async (email: string, password: string): Promise<boolean> => {
    const userData = mockUsers[email];
    if (userData && userData.password === password) {
      setUser(userData.user);
      return true;
    }
    return false;
  };

  const signUp = async (email: string, password: string): Promise<boolean> => {
    if (mockUsers[email]) {
      return false; // User already exists
    }

    const newUser: User = {
      id: `user_${Date.now()}`,
      email,
      anonymousName: generateAnonymousName(),
      joinDate: new Date().toISOString(),
      streak: 0,
      totalPoints: 0
    };

    mockUsers[email] = { password, user: newUser };
    setUser(newUser);
    return true;
  };

  const signOut = () => {
    setUser(null);
  };

  const updateStreak = () => {
    if (user) {
      setUser(prev => prev ? { ...prev, streak: prev.streak + 1 } : null);
    }
  };

  const addPoints = (points: number) => {
    if (user) {
      setUser(prev => prev ? { ...prev, totalPoints: prev.totalPoints + points } : null);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        signIn,
        signUp,
        signOut,
        updateStreak,
        addPoints,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};