import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Workout, Subscription, AnamneseData, Product, CartItem, WeekRange } from '../types';

interface AppContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  workouts: Workout[];
  setWorkouts: (workouts: Workout[]) => void;
  subscription: Subscription | null;
  setSubscription: (subscription: Subscription | null) => void;
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isAuthenticated: boolean;
  login: (email: string, password: string) => any;
  logout: () => void;
  completeAnamnese: (data: AnamneseData) => void;
  completeWorkout: (workoutId: string) => void;
  currentWeek: (date?: any) => WeekRange;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const isAuthenticated = !!user;

  useEffect(() => {
    // Load user from localStorage
    const savedUser = localStorage.getItem('xrun_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }

  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    // try {
      const response = await fetch(`${import.meta.env.VITE_API}/auth/login`, {
          method: 'POST',
          credentials: 'include',
          headers: {
              'Content-Type': 'application/json',
          },
          body: JSON.stringify({ email, password }),
      })


      if (response.ok) {
        const data = await response.json()
        const userData = data.user;
        localStorage.setItem('xrun_user', JSON.stringify(data.user));
        localStorage.setItem('xrun_token', data.token);
        setUser(userData);
        return true;
      }
      return false;

  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('xrun_user');
    localStorage.removeItem('xrun_token');
  };

  const completeAnamnese = (data: any) => {
    // const newUser: User = {
    //   id: Math.random().toString(36).substr(2, 9),
    //   name: data.user.name,
    //   email: data.user.email,
    //   phone: data.user.phone,
    //   birthDate: data.user.birth,
    //   gender: data.user.gender,
    //   height: data.user.height,
    //   weight: data.user.weight,
    //   goals: data.goals,
    //   targetDistance: data.targetDistance as any,
    //   availableDays: data.availableDays,
    //   xrunPoints: 0,
    //   stravaConnected: false
    // };

    setUser(data.user);
    localStorage.setItem('xrun_user', JSON.stringify(data.user));
    localStorage.setItem('xrun_token', data.token);
    
    // Set initial workouts based on available days
    // const initialWorkouts = data.availableDays.slice(0, 3).map((day, index) => ({
    //   id: `initial-${index + 1}`,
    //   week: 1,
    //   day,
    //   date: new Date(Date.now() + index * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    //   type: ['recuperação', 'intervalado', 'longão'][index] as any,
    //   volume: ['3km', '5km', '8km'][index],
    //   description: [
    //     'Corrida leve e contínua em ritmo confortável',
    //     'Aquecimento 10min + 5x(2min forte/1min recuperação) + Volta à calma 10min',
    //     'Corrida contínua em ritmo moderado'
    //   ][index],
    //   completed: false,
    //   points: [100, 150, 200][index]
    // }));
    
    // setWorkouts(initialWorkouts);
  };

  const completeWorkout = (workoutId: string) => {
    setWorkouts(prev => 
      prev.map(workout => {
        if (workout.id === workoutId && !workout.completed) {
          if (user) {
            // const updatedUser = { ...user };
            // const updatedUser = { ...user, xrunPoints: user.xrunPoints + workout.points };
            // setUser(updatedUser);
            // localStorage.setItem('xrun_user', JSON.stringify(updatedUser));
          }
          return { ...workout, completed: true };
        }
        return workout;
      })
    );
  };

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existingItem = prev.find(item => item.product.id === product.id);
      if (existingItem) {
        return prev.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prev =>
      prev.map(item =>
        item.product.id === productId
          ? { ...item, quantity }
          : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const currentWeek = (date: Date = new Date()): WeekRange => {
    const start = new Date(date);
    const day = start.getDay();
    const diff = start.getDate() - (day === 0 ? 6 : day - 1); // Ajusta para segunda-feira
    start.setDate(diff);
    start.setHours(0, 0, 0, 0);

    const end = new Date(start);
    end.setDate(start.getDate() + 6);
    end.setHours(20, 59, 59, 999);

    const startDate = start.toISOString().split("T")[0];
    const endDate = end.toISOString().split("T")[0];

    return { startDate, endDate, start, end };
  };

  return (
    <AppContext.Provider value={{
      user,
      setUser,
      workouts,
      setWorkouts,
      subscription,
      setSubscription,
      cart,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      clearCart,
      isCartOpen,
      setIsCartOpen,
      isAuthenticated,
      login,
      logout,
      completeAnamnese,
      completeWorkout,
      currentWeek
    }}>
      {children}
    </AppContext.Provider>
  );
};