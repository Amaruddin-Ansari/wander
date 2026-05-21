import { create } from 'zustand'

export const useAuthStore = create((set, get) => {
  // Load initial data from localStorage
  const getStoredUsers = () => {
    try {
      const stored = localStorage.getItem('wander_users');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  };

  const getStoredUser = () => {
    try {
      const stored = localStorage.getItem('wander_current_user');
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  };

  return {
    users: getStoredUsers(),
    currentUser: getStoredUser(),
    error: null,

    registerUser: (username, email, password) => {
      set({ error: null });
      const currentUsers = get().users;
      
      const emailExists = currentUsers.some(u => u.email.toLowerCase() === email.toLowerCase());
      const usernameExists = currentUsers.some(u => u.username.toLowerCase() === username.toLowerCase());

      if (emailExists) {
        set({ error: 'Email is already registered' });
        return false;
      }
      if (usernameExists) {
        set({ error: 'Username is already taken' });
        return false;
      }

      const newUser = {
        id: 'usr_' + Math.random().toString(36).substr(2, 9),
        username,
        email,
        password,
        avatar: `https://api.dicebear.com/7.x/adventurer/svg?seed=${username}`,
        bio: 'Travel enthusiast looking for the next adventure.',
        dateCreated: new Date().toISOString()
      };

      const updatedUsers = [...currentUsers, newUser];
      localStorage.setItem('wander_users', JSON.stringify(updatedUsers));
      localStorage.setItem('wander_current_user', JSON.stringify(newUser));

      set({ users: updatedUsers, currentUser: newUser });
      return true;
    },

    loginUser: (usernameOrEmail, password) => {
      set({ error: null });
      const currentUsers = get().users;
      
      const user = currentUsers.find(u => 
        (u.username.toLowerCase() === usernameOrEmail.toLowerCase() || 
         u.email.toLowerCase() === usernameOrEmail.toLowerCase()) && 
        u.password === password
      );

      if (!user) {
        set({ error: 'Invalid username/email or password' });
        return false;
      }

      localStorage.setItem('wander_current_user', JSON.stringify(user));
      set({ currentUser: user });
      return true;
    },

    logoutUser: () => {
      localStorage.removeItem('wander_current_user');
      set({ currentUser: null });
    },

    updateProfile: (updatedFields) => {
      const { currentUser, users } = get();
      if (!currentUser) return false;

      const updatedUser = { ...currentUser, ...updatedFields };
      const updatedUsers = users.map(u => u.id === currentUser.id ? updatedUser : u);

      localStorage.setItem('wander_current_user', JSON.stringify(updatedUser));
      localStorage.setItem('wander_users', JSON.stringify(updatedUsers));

      set({ currentUser: updatedUser, users: updatedUsers });
      return true;
    },
    
    clearError: () => set({ error: null })
  };
})
