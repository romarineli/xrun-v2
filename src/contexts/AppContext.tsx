import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Workout, Subscription, AnamneseData } from '../types';

interface AppContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  workouts: Workout[];
  setWorkouts: (workouts: Workout[]) => void;
  subscription: Subscription | null;
  setSubscription: (subscription: Subscription | null) => void;
  isAuthenticated: boolean;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  completeAnamnese: (data: AnamneseData) => void;
  completeWorkout: (workoutId: string) => void;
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

  const isAuthenticated = !!user;

  useEffect(() => {
    // Load user from localStorage
    const savedUser = localStorage.getItem('xrun_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }

    // Load sample workouts
    setWorkouts([
      {
        id: '1',
        week: 1,
        day: 'Segunda',
        date: '2025-01-20',
        type: 'intervalado',
        volume: '5km',
        description: 'Aquecimento 10min + 5x(2min forte/1min recuperação) + Volta à calma 10min',
        completed: false,
        points: 150
      },
      {
        id: '2',
        week: 1,
        day: 'Quarta',
        date: '2025-01-22',
        type: 'recuperação',
        volume: '3km',
        description: 'Corrida leve e contínua em ritmo confortável',
        completed: true,
        points: 100
      },
      {
        id: '3',
        week: 1,
        day: 'Sábado',
        date: '2025-01-25',
        type: 'longão',
        volume: '8km',
        description: 'Corrida contínua em ritmo moderado',
        completed: false,
        points: 200
      }
    ]);
  }, []);

  const login = (email: string, password: string): boolean => {
    // Simple login validation
    const savedUser = localStorage.getItem('xrun_user');
    if (savedUser) {
      const userData = JSON.parse(savedUser);
      if (userData.email === email && userData.password === password) {
        setUser(userData);
        return true;
      }
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('xrun_user');
  };

  const completeAnamnese = (data: AnamneseData) => {
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      name: data.name,
      email: data.email,
      phone: data.phone,
      birthDate: data.birthDate,
      gender: data.gender,
      height: data.height,
      weight: data.weight,
      password: data.password,
      goals: data.goals,
      targetDistance: data.targetDistance as any,
      availableDays: data.availableDays,
      xrunPoints: 0,
      stravaConnected: false
    };

    setUser(newUser);
    localStorage.setItem('xrun_user', JSON.stringify(newUser));
    
    // Set initial workouts based on available days
    const initialWorkouts = data.availableDays.slice(0, 3).map((day, index) => ({
      id: `initial-${index + 1}`,
      week: 1,
      day,
      date: new Date(Date.now() + index * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      type: ['recuperação', 'intervalado', 'longão'][index] as any,
      volume: ['3km', '5km', '8km'][index],
      description: [
        'Corrida leve e contínua em ritmo confortável',
        'Aquecimento 10min + 5x(2min forte/1min recuperação) + Volta à calma 10min',
        'Corrida contínua em ritmo moderado'
      ][index],
      completed: false,
      points: [100, 150, 200][index]
    }));
    
    setWorkouts(initialWorkouts);
  };

  const completeWorkout = (workoutId: string) => {
    setWorkouts(prev => 
      prev.map(workout => {
        if (workout.id === workoutId && !workout.completed) {
          if (user) {
            const updatedUser = { ...user, xrunPoints: user.xrunPoints + workout.points };
            setUser(updatedUser);
            localStorage.setItem('xrun_user', JSON.stringify(updatedUser));
          }
          return { ...workout, completed: true };
        }
        return workout;
      })
    );
  };

  return (
    <AppContext.Provider value={{
      user,
      setUser,
      workouts,
      setWorkouts,
      subscription,
      setSubscription,
      isAuthenticated,
      login,
      logout,
      completeAnamnese,
      completeWorkout
    }}>
      {children}
    </AppContext.Provider>
  );
};