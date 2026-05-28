import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useEffect, useState } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [userToken, setUserToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkLogin();
  }, []);

  const checkLogin = async () => {
    try {
      const token = await AsyncStorage.getItem('token');
      if (token) {
        setUserToken(token);
      }
    } catch (e) {
      console.log('Failed to check login state', e);
    } finally {
      setLoading(false);
    }
  };

  const login = async () => {
    try {
      await AsyncStorage.setItem('token', 'food-user');
      setUserToken('food-user');
    } catch (e) {
      console.log('Failed to save login token', e);
    }
  };

  const logout = async () => {
    try {
      await AsyncStorage.removeItem('token');
      setUserToken(null);
    } catch (e) {
      console.log('Failed to remove login token', e);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        userToken,
        login,
        logout,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};