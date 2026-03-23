import React from 'react'
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Profile = () => {
   const { user, isLoading } = useAuth();
   const  no_plan = true;

  if (!user && !isLoading) {
    return <Navigate to="/auth-sign" replace />;
  }
  if (no_plan) {
    return <Navigate to="/onboarding" replace />;
  }
  return (
    <div>Profile</div>
  )
}

export default Profile