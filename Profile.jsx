import React from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../store/store';

const Profile = () => {
  const { user } = useStore();

  if (!user) {
    return (
      <div className="text-center py-16">
        <p className="text-xl mb-4">Please login to view your profile</p>
        <Link to="/login" className="btn-primary py-2 px-4">Login</Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl">
      <h1 className="text-3xl font-bold mb-8">My Profile</h1>

      <div className="card mb-6">
        <h3 className="text-xl font-bold mb-4">Personal Information</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-gray-600 text-sm">First Name</p>
            <p className="font-semibold">{user.firstName}</p>
          </div>
          <div>
            <p className="text-gray-600 text-sm">Last Name</p>
            <p className="font-semibold">{user.lastName}</p>
          </div>
          <div className="col-span-2">
            <p className="text-gray-600 text-sm">Email</p>
            <p className="font-semibold">{user.email}</p>
          </div>
          <div className="col-span-2">
            <p className="text-gray-600 text-sm">Phone</p>
            <p className="font-semibold">{user.phone}</p>
          </div>
        </div>
      </div>

      <div className="card">
        <h3 className="text-xl font-bold mb-4">Account</h3>
        <p className="text-gray-600 mb-4">Member since {new Date(user.createdAt).toLocaleDateString()}</p>
        <Link to="/orders" className="btn-primary py-2 px-4">View Orders</Link>
      </div>
    </div>
  );
};

export default Profile;
