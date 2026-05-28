import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCartIcon, UserIcon, Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'
import { useStore } from '../store/store';

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useStore();
  const cartItems = useStore(state => state.cartItems);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container flex justify-between items-center py-4">
        <Link to="/" className="text-2xl font-bold text-green-600">
          🌾 AgriCommerce
        </Link>

        <nav className="hidden md:flex gap-6">
          <Link to="/" className="hover:text-green-600 transition">Home</Link>
          <Link to="/products" className="hover:text-green-600 transition">Products</Link>
          <Link to="/about" className="hover:text-green-600 transition">About</Link>
          <Link to="/contact" className="hover:text-green-600 transition">Contact</Link>
        </nav>

        <div className="flex items-center gap-4">
          <Link to="/cart" className="relative">
            <ShoppingCartIcon className="w-6 h-6" />
            {cartItems.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                {cartItems.length}
              </span>
            )}
          </Link>

          {user ? (
            <div className="flex items-center gap-3">
              <Link to="/profile" className="flex items-center gap-2 hover:text-green-600">
                <UserIcon className="w-6 h-6" />
                {user.firstName}
              </Link>
              <button
                onClick={logout}
                className="btn-primary text-sm"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex gap-2">
              <Link to="/login" className="btn-outline text-sm">Login</Link>
              <Link to="/register" className="btn-primary text-sm">Register</Link>
            </div>
          )}

          <button
            className="md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <XMarkIcon className="w-6 h-6" /> : <Bars3Icon className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="md:hidden bg-gray-100 p-4 flex flex-col gap-4">
          <Link to="/" className="hover:text-green-600" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link to="/products" className="hover:text-green-600" onClick={() => setMenuOpen(false)}>Products</Link>
          <Link to="/about" className="hover:text-green-600" onClick={() => setMenuOpen(false)}>About</Link>
          <Link to="/contact" className="hover:text-green-600" onClick={() => setMenuOpen(false)}>Contact</Link>
        </nav>
      )}
    </header>
  );
};

export default Header;
