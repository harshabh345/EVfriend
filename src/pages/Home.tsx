import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Trophy, Flag } from 'lucide-react';

const Home = () => {
  const categories = [
    { id: 'tees', name: 'Tees', clickable: true },
    { id: 'hoodies', name: 'Hoodies', clickable: false },
    { id: 'caps', name: 'Caps', clickable: false },
    { id: 'jackets', name: 'Jackets', clickable: false },
    { id: 'accessories', name: 'Accessories', clickable: false },
  ];

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-gray-900 to-gray-800 text-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-red-700 opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="max-w-3xl">
            <div className="flex items-center space-x-3 mb-6">
              <Zap className="h-8 w-8 text-red-500" />
              <span className="text-red-500 font-semibold tracking-wide uppercase">Race Ready</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
              Speed Meets
              <span className="text-red-500 block">Style</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Premium F1-inspired streetwear for those who live life in the fast lane. 
              Where racing heritage meets urban fashion.
            </p>
            <Link
              to="/category/tees"
              className="inline-flex items-center bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg font-semibold transition-all transform hover:scale-105 shadow-lg"
            >
              View All Products
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
        <div className="absolute bottom-0 right-0 opacity-10">
          <div className="w-96 h-96 bg-gradient-to-br from-red-500 to-transparent rounded-full blur-3xl"></div>
        </div>
      </section>

      {/* Category Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Shop by Category</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover our collection of F1-inspired apparel and accessories designed for speed enthusiasts.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {categories.map((category, index) => {
            const icons = [Trophy, Flag, Zap, ArrowRight, Flag];
            const Icon = icons[index];
            
            if (category.clickable) {
              return (
                <Link
                  key={category.id}
                  to={`/category/${category.id}`}
                  className="group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6 border border-gray-200 hover:border-red-300 transform hover:-translate-y-1"
                >
                  <div className="text-center">
                    <div className="bg-gradient-to-br from-red-500 to-red-600 text-white p-4 rounded-full w-16 h-16 mx-auto mb-4 group-hover:scale-110 transition-transform flex items-center justify-center">
                      <Icon className="h-8 w-8" />
                    </div>
                    <h3 className="font-semibold text-gray-900 group-hover:text-red-600 transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-sm text-gray-500 mt-1">Explore collection</p>
                  </div>
                </Link>
              );
            }

            return (
              <div
                key={category.id}
                className="bg-gray-100 rounded-xl p-6 border border-gray-200 cursor-not-allowed opacity-60"
              >
                <div className="text-center">
                  <div className="bg-gray-400 text-white p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                    <Icon className="h-8 w-8" />
                  </div>
                  <h3 className="font-semibold text-gray-600">{category.name}</h3>
                  <p className="text-sm text-gray-400 mt-1">Coming soon</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Feature Section */}
      <section className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <Trophy className="h-12 w-12 text-red-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Premium Quality</h3>
              <p className="text-gray-400">Race-tested materials for ultimate performance and style.</p>
            </div>
            <div className="text-center">
              <Zap className="h-12 w-12 text-red-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Lightning Fast</h3>
              <p className="text-gray-400">Quick delivery to get you race-ready in no time.</p>
            </div>
            <div className="text-center">
              <Flag className="h-12 w-12 text-red-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Racing Heritage</h3>
              <p className="text-gray-400">Authentic F1-inspired designs from the track to the street.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;