import React from 'react';
import { Link } from 'react-router-dom';

const Category = () => {
  const products = [
    {
      id: '1',
      name: 'Racing Stripe Tee',
      price: 45,
      image: 'https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=500',
    },
    {
      id: '2',
      name: 'Speed Demon Tee',
      price: 50,
      image: 'https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=500',
    },
    {
      id: '3',
      name: 'Podium Victory Tee',
      price: 48,
      image: 'https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=500',
    },
    {
      id: '4',
      name: 'Track Master Tee',
      price: 52,
      image: 'https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=500',
    },
    {
      id: '5',
      name: 'Apex Legend Tee',
      price: 46,
      image: 'https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=500',
    },
    {
      id: '6',
      name: 'Burnout Classic Tee',
      price: 44,
      image: 'https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=500',
    },
    {
      id: '7',
      name: 'Championship Tee',
      price: 55,
      image: 'https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=500',
    },
    {
      id: '8',
      name: 'Grid Position Tee',
      price: 49,
      image: 'https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=500',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Tees Collection</h1>
        <p className="text-gray-600">Premium F1-inspired tees for racing enthusiasts</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <Link
            key={product.id}
            to={`/product/${product.id}`}
            className="group bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-200 hover:border-red-300"
          >
            <div className="aspect-w-1 aspect-h-1 bg-gray-200 overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="p-4">
              <h3 className="text-lg font-semibold text-gray-900 group-hover:text-red-600 transition-colors">
                {product.name}
              </h3>
              <p className="text-xl font-bold text-red-600 mt-2">${product.price}</p>
              <div className="mt-3">
                <span className="inline-block bg-red-600 text-white px-3 py-1 rounded-full text-sm font-medium group-hover:bg-red-700 transition-colors">
                  View Details
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Category;