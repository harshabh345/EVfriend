import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, User, Heart, Zap } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Header = () => {
  const { getItemCount } = useCart();
  const { isAuthenticated, user, logout } = useAuth();
  const location = useLocation();
  const itemCount = getItemCount();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="bg-gray-900 text-white shadow-lg relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-red-700 opacity-10"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="bg-red-600 p-2 rounded-lg group-hover:bg-red-700 transition-colors">
              <Zap className="h-6 w-6" />
            </div>
            <span className="text-xl font-bold tracking-wide">F1GEAR</span>
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className={`hover:text-red-400 transition-colors ${
                isActive('/') ? 'text-red-400 border-b-2 border-red-400' : ''
              }`}
            >
              Home
            </Link>
            <Link
              to="/category/tees"
              className={`hover:text-red-400 transition-colors ${
                isActive('/category/tees') ? 'text-red-400 border-b-2 border-red-400' : ''
              }`}
            >
              Products
            </Link>
          </nav>

          <div className="flex items-center space-x-4">
            <button className="p-2 hover:bg-gray-800 rounded-lg transition-colors">
              <Heart className="h-5 w-5" />
            </button>
            
            <Link
              to="/cart"
              className="p-2 hover:bg-gray-800 rounded-lg transition-colors relative"
            >
              <ShoppingCart className="h-5 w-5" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </Link>

            {isAuthenticated ? (
              <div className="relative group">
                <button className="p-2 hover:bg-gray-800 rounded-lg transition-colors flex items-center space-x-2">
                  <User className="h-5 w-5" />
                  <span className="hidden md:inline">{user?.name}</span>
                </button>
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                  <button
                    onClick={logout}
                    className="block w-full text-left px-4 py-2 text-gray-800 hover:bg-gray-100"
                  >
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <Link
                to="/login"
                className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
              >
                <User className="h-5 w-5" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;