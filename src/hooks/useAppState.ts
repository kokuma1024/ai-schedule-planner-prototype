import { useState, useEffect } from 'react';
import { AppState, Goal, Task, Review, User } from '../types';
import { mockGoals, mockTasks, mockReviews } from '../utils/mockData';

export const useAppState = () => {
  const [state, setState] = useState<AppState>({
    user: null,
    currentView: 'landing',
    goals: [],
    tasks: [],
    reviews: [],
    isLoading: false
  });

  // Initialize PWA
  useEffect(() => {
    // Register service worker
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js');
    }

    // Check for existing session
    const savedUser = localStorage.getItem('taskflow-user');
    if (savedUser) {
      const user = JSON.parse(savedUser);
      setState(prev => ({
        ...prev,
        user,
        currentView: 'dashboard',
        goals: mockGoals,
        tasks: mockTasks,
        reviews: mockReviews
      }));
    }
  }, []);

  const login = async (mockUser: User) => {
    setState(prev => ({ ...prev, isLoading: true }));
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    localStorage.setItem('taskflow-user', JSON.stringify(mockUser));
    setState(prev => ({
      ...prev,
      user: mockUser,
      currentView: 'dashboard',
      goals: mockGoals,
      tasks: mockTasks,
      reviews: mockReviews,
      isLoading: false
    }));
  };

  const logout = () => {
    localStorage.removeItem('taskflow-user');
    setState({
      user: null,
      currentView: 'landing',
      goals: [],
      tasks: [],
      reviews: [],
      isLoading: false
    });
  };

  const setView = (view: AppState['currentView']) => {
    setState(prev => ({ ...prev, currentView: view }));
  };

  const addGoal = (goal: Goal) => {
    setState(prev => ({
      ...prev,
      goals: [...prev.goals, goal]
    }));
  };

  const updateGoal = (goalId: string, updates: Partial<Goal>) => {
    setState(prev => ({
      ...prev,
      goals: prev.goals.map(g => g.id === goalId ? { ...g, ...updates } : g)
    }));
  };

  const addTask = (task: Task) => {
    setState(prev => ({
      ...prev,
      tasks: [...prev.tasks, task]
    }));
  };

  const updateTask = (taskId: string, updates: Partial<Task>) => {
    setState(prev => ({
      ...prev,
      tasks: prev.tasks.map(t => t.id === taskId ? { ...t, ...updates } : t)
    }));
  };

  const addReview = (review: Review) => {
    setState(prev => ({
      ...prev,
      reviews: [...prev.reviews, review]
    }));
  };

  return {
    state,
    actions: {
      login,
      logout,
      setView,
      addGoal,
      updateGoal,
      addTask,
      updateTask,
      addReview
    }
  };
};