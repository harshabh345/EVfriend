import React, { useState, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { Search, Plus, Minus, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Product = () => {
  const { id } = useParams<{ id: string }>();
  const { addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState('M');
  const [searchQuery, setSearchQuery] = useState('');

  const allProducts = [
    {
      id: '1',
      name: 'Racing Stripe Tee',
      price: 45,
      image: 'https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=500',
      description: 'Premium cotton tee featuring iconic racing stripes inspired by F1 liveries. Perfect for everyday wear with a touch of racing heritage.',
      tags: ['racing', 'stripe', 'premium', 'cotton']
    },
    {
      id: '2',
      name: 'Speed Demon Tee',
      price: 50,
      image: 'https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=500',
      description: 'Unleash your inner speed demon with this bold graphic tee. Features aerodynamic design elements and moisture-wicking fabric.',
      tags: ['speed', 'demon', 'graphic', 'performance']
    },
    {
      id: '3',
      name: 'Podium Victory Tee',
      price: 48,
      image: 'https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=500',
      description: 'Celebrate victory with this championship-inspired tee. Commemorates the thrill of reaching the podium in style.',
      tags: ['podium', 'victory', 'championship', 'celebration']
    },
    {
      id: '4',
      name: 'Track Master Tee',
      price: 52,
      image: 'https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=500',
      description: 'Master the track and the streets with this technical tee. Features track-inspired graphics and premium construction.',
      tags: ['track', 'master', 'technical', 'graphics']
    },
    {
      id: '5',
      name: 'Apex Legend Tee',
      price: 46,
      image: 'https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=500',
      description: 'Navigate every apex like a legend. This tee features precision-inspired design with comfort that lasts all day.',
      tags: ['apex', 'legend', 'precision', 'comfort']
    },
    {
      id: '6',
      name: 'Burnout Classic Tee',
      price: 44,
      image: 'https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=500',
      description: 'Classic design meets modern attitude. Perfect for those who appreciate the art of the perfect burnout.',
      tags: ['burnout', 'classic', 'attitude', 'modern']
    },
    {
      id: '7',
      name: 'Championship Tee',
      price: 55,
      image: 'https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=500',
      description: 'Wear the championship spirit. This premium tee celebrates racing excellence with superior quality and design.',
      tags: ['championship', 'premium', 'excellence', 'quality']
    },
    {
      id: '8',
      name: 'Grid Position Tee',
      price: 49,
      image: 'https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=500',
      description: 'Secure your grid position in style. Features racing grid-inspired design elements and comfortable fit.',
      tags: ['grid', 'position', 'design', 'comfortable']
    },
  ];

  const currentProduct = allProducts.find(p => p.id === id);
  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

  const filteredProducts = useMemo(() => {
    if (!searchQuery.trim()) return allProducts;
    
    return allProducts.filter(product =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  }, [searchQuery, allProducts]);

  const handleAddToCart = () => {
    if (currentProduct) {
      addToCart({
        id: `${currentProduct.id}-${selectedSize}`,
        name: currentProduct.name,
        price: currentProduct.price,
        image: currentProduct.image,
        size: selectedSize,
      });
    }
  };

  if (!currentProduct) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h1 className="text-2xl font-bold text-gray-900">Product not found</h1>
        <p className="text-gray-600 mt-2">The product you're looking for doesn't exist.</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Product Details */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        <div className="space-y-4">
          <div className="aspect-w-1 aspect-h-1 bg-gray-200 rounded-lg overflow-hidden">
            <img
              src={currentProduct.image}
              alt={currentProduct.name}
              className="w-full h-96 object-cover"
            />
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{currentProduct.name}</h1>
            <p className="text-2xl font-bold text-red-600 mt-2">${currentProduct.price}</p>
          </div>

          <p className="text-gray-600 leading-relaxed">{currentProduct.description}</p>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Size</label>
              <div className="grid grid-cols-6 gap-2">
                {sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-2 px-3 text-sm font-medium rounded-md border transition-all ${
                      selectedSize === size
                        ? 'bg-red-600 text-white border-red-600'
                        : 'bg-white text-gray-700 border-gray-300 hover:border-red-300'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleAddToCart}
              className="w-full bg-red-600 hover:bg-red-700 text-white py-4 px-6 rounded-lg font-semibold flex items-center justify-center space-x-2 transition-colors"
            >
              <ShoppingCart className="h-5 w-5" />
              <span>Add to Cart</span>
            </button>
          </div>
        </div>
      </div>

      {/* Search Section */}
      <div className="border-t pt-12">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Search Products</h2>
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="text"
              placeholder="Search by name, description, or tags..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
            />
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="text-center py-12">
            <Search className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No products found</h3>
            <p className="text-gray-600">
              Try adjusting your search terms or browse our full collection.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow border border-gray-200"
              >
                <div className="aspect-w-1 aspect-h-1 bg-gray-200 overflow-hidden rounded-t-lg">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 object-cover"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-900">{product.name}</h3>
                  <p className="text-xl font-bold text-red-600 mt-1">${product.price}</p>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {product.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="inline-block bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Product;