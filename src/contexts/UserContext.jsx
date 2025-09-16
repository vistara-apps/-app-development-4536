import React, { createContext, useContext, useReducer, useEffect } from 'react';

const UserContext = createContext();

const initialState = {
  user: null,
  currentProject: null,
  projects: [],
  subscriptionTier: null,
  onboardingStep: 0,
  brandKit: null,
  website: null,
  marketingAssets: [],
  isAuthenticated: false,
};

function userReducer(state, action) {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload, isAuthenticated: true };
    case 'SET_SUBSCRIPTION':
      return { ...state, subscriptionTier: action.payload };
    case 'SET_ONBOARDING_STEP':
      return { ...state, onboardingStep: action.payload };
    case 'CREATE_PROJECT':
      const newProject = {
        projectId: Date.now().toString(),
        ...action.payload,
        status: 'active',
        createdAt: new Date().toISOString(),
      };
      return {
        ...state,
        projects: [...state.projects, newProject],
        currentProject: newProject,
      };
    case 'SET_BRAND_KIT':
      return { ...state, brandKit: action.payload };
    case 'SET_WEBSITE':
      return { ...state, website: action.payload };
    case 'ADD_MARKETING_ASSET':
      return {
        ...state,
        marketingAssets: [...state.marketingAssets, action.payload],
      };
    case 'LOGOUT':
      return initialState;
    default:
      return state;
  }
}

export function UserProvider({ children }) {
  const [state, dispatch] = useReducer(userReducer, initialState);

  // Simulate persistence
  useEffect(() => {
    const savedState = localStorage.getItem('launchnest-user');
    if (savedState) {
      const parsed = JSON.parse(savedState);
      dispatch({ type: 'SET_USER', payload: parsed.user });
      if (parsed.subscriptionTier) {
        dispatch({ type: 'SET_SUBSCRIPTION', payload: parsed.subscriptionTier });
      }
    }
  }, []);

  useEffect(() => {
    if (state.user) {
      localStorage.setItem('launchnest-user', JSON.stringify({
        user: state.user,
        subscriptionTier: state.subscriptionTier,
      }));
    }
  }, [state.user, state.subscriptionTier]);

  return (
    <UserContext.Provider value={{ state, dispatch }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}