// src/ReduxProvider.tsx
"use client"; // This line makes the component a Client Component

import React from 'react';
import { Provider } from 'react-redux';
import store from './store'; // Adjust the path as necessary

const ReduxProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <Provider store={store}>{children}</Provider>;
};

export default ReduxProvider;