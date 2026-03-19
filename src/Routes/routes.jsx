import React from 'react';
import { Route, Routes } from 'react-router-dom';  
import Login from '../pages/Login';
import PublicRoute from './PublicRoute';
import ProtectedRoute from './ProtectedRoute';
import Dashboard from '../pages/Dashboard';
import AssetList from '../pages/AssetList';
import Maintenance from '../pages/Maintenance';
import Profile from '../pages/Profile';
import NotFound from '../pages/NotFound';

const AppRoutes = () => {
  return (
    <Routes> 
      <Route path='/' element={<PublicRoute />}>
        <Route index element={<Login />} />
      </Route>
      <Route path='/' element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/asset-list" element={<AssetList />} />
        <Route path="/maintenance" element={<Maintenance />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
