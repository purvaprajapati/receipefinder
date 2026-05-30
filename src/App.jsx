import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Layouts
import MainLayout from './layouts/MainLayout';
import AuthLayout from './layouts/AuthLayout';

// Routes Guard
import ProtectedRoute from './routes/ProtectedRoute';

// State Context Providers
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import { AuthProvider } from './context/AuthContext';
import { RecipeProvider } from './context/RecipeContext';
import { MealPlannerProvider } from './context/MealPlannerContext';
import { ShoppingListProvider } from './context/ShoppingListContext';

// Pages
import Login from './pages/Auth/Login';
import Signup from './pages/Auth/Signup';
import ForgotPassword from './pages/Auth/ForgotPassword';

import Home from './pages/Home';
import RecipeFinder from './pages/RecipeFinder';
import RecipeDetails from './pages/RecipeDetails';
import MealPlanner from './pages/MealPlanner';
import ShoppingList from './pages/ShoppingList';
import RecipeCreation from './pages/RecipeCreation';
import Community from './pages/Community';
import Analytics from './pages/Analytics';
import AdminPanel from './pages/AdminPanel';
import Profile from './pages/Profile';

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <AuthProvider>
          <RecipeProvider>
            <MealPlannerProvider>
              <ShoppingListProvider>
                <Router>
                  <Routes>
                    
                    {/* 1. Public Authentication Routes (AuthLayout) */}
                    <Route 
                      path="/login" 
                      element={
                        <AuthLayout>
                          <Login />
                        </AuthLayout>
                      } 
                    />
                    <Route 
                      path="/signup" 
                      element={
                        <AuthLayout>
                          <Signup />
                        </AuthLayout>
                      } 
                    />
                    <Route 
                      path="/forgot-password" 
                      element={
                        <AuthLayout>
                          <ForgotPassword />
                        </AuthLayout>
                      } 
                    />

                    {/* 2. Protected Application Routes (MainLayout + ProtectedRoute Guard) */}
                    <Route 
                      path="/" 
                      element={
                        <ProtectedRoute>
                          <MainLayout>
                            <Home />
                          </MainLayout>
                        </ProtectedRoute>
                      } 
                    />
                    <Route 
                      path="/search" 
                      element={
                        <ProtectedRoute>
                          <MainLayout>
                            <RecipeFinder />
                          </MainLayout>
                        </ProtectedRoute>
                      } 
                    />
                    <Route 
                      path="/recipe/:id" 
                      element={
                        <ProtectedRoute>
                          <MainLayout>
                            <RecipeDetails />
                          </MainLayout>
                        </ProtectedRoute>
                      } 
                    />
                    <Route 
                      path="/planner" 
                      element={
                        <ProtectedRoute>
                          <MainLayout>
                            <MealPlanner />
                          </MainLayout>
                        </ProtectedRoute>
                      } 
                    />
                    <Route 
                      path="/shopping-list" 
                      element={
                        <ProtectedRoute>
                          <MainLayout>
                            <ShoppingList />
                          </MainLayout>
                        </ProtectedRoute>
                      } 
                    />
                    <Route 
                      path="/create-recipe" 
                      element={
                        <ProtectedRoute>
                          <MainLayout>
                            <RecipeCreation />
                          </MainLayout>
                        </ProtectedRoute>
                      } 
                    />
                    <Route 
                      path="/community" 
                      element={
                        <ProtectedRoute>
                          <MainLayout>
                            <Community />
                          </MainLayout>
                        </ProtectedRoute>
                      } 
                    />
                    <Route 
                      path="/analytics" 
                      element={
                        <ProtectedRoute>
                          <MainLayout>
                            <Analytics />
                          </MainLayout>
                        </ProtectedRoute>
                      } 
                    />
                    <Route 
                      path="/admin" 
                      element={
                        <ProtectedRoute>
                          <MainLayout>
                            <AdminPanel />
                          </MainLayout>
                        </ProtectedRoute>
                      } 
                    />
                    <Route 
                      path="/profile" 
                      element={
                        <ProtectedRoute>
                          <MainLayout>
                            <Profile />
                          </MainLayout>
                        </ProtectedRoute>
                      } 
                    />

                  </Routes>
                </Router>
              </ShoppingListProvider>
            </MealPlannerProvider>
          </RecipeProvider>
        </AuthProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}
