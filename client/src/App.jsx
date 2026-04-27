import React from 'react';
import  {Routes, BrowserRouter, Navigate, Route, Router } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
// pages
import Login from './pages/Login.jsx';
import SignUp from './pages/SignUp.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Pantry from './pages/Pantry';
import RecipeGenerator from './pages/RecipeGenerator.jsx';
import MyRecipes from './pages/MyRecipes.jsx';
import RecipeDetail from './pages/RecipeDetail.jsx';
import MealPlanner from './pages/MealPlanner.jsx';
import ShoppingList from './pages/ShoppingList.jsx';
import Settings from './pages/Settings.jsx';
import NotFound from './pages/NotFound.jsx';

const App = () => {
  
  return (
    <>
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path='/login' element={<Login />} />
          <Route path='/signup' element={<SignUp />} />

          {/* Protected Routes */}
          <Route path='/dashboard' element={<Dashboard />} />
          {/* pages */}
          <Route path="/pantry" element={<Pantry />} />
          <Route path="/generate" element={<RecipeGenerator />} />
          <Route path="/recipes" element={<MyRecipes />} />
          <Route path="/recipes/:id" element={<RecipeDetail />} />
          <Route path="/meal-plan" element={<MealPlanner/>} />
          <Route path="/shopping-list" element={<ShoppingList />} />
          <Route path="/settings" element={<Settings />} />
          {/* default redirect */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          {/* not found */}
          <Route path='/*' element={<NotFound/>}/>

        </Routes>
      </BrowserRouter>
      {/* Toast Notifications */}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#fff',
            color: '#111827',
            border: '1px solid #e5e7eb',
            borderRadius: '0.5rem',
          },
          success: {
            iconTheme: {
              primary: '#10b981',
              secondary: '#fff',
            },
          },
          error: {
            iconTheme: {
              primary: '#ef4444',
              secondary: '#fff',
            },
          },
        }}
      />



    </>
  )
}

export default App
