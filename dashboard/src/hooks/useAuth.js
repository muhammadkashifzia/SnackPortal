import { useEffect } from 'react';
import { useAuthContext } from '../context/AuthContext';

export const useAuth = () => {
  const auth = useAuthContext();

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser && !auth.user) {
      auth.login(JSON.parse(storedUser));
    }
  }, [auth]);

  return auth;
};
