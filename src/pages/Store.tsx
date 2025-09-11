import React, { useState } from 'react';
import { ShoppingCart, Filter, Star } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { Product } from '../types';

const Store: React.FC = () => {
  const { addToCart, setIsCartOpen } = useApp();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const products: Product[] = [
    {
      id: '1',
      name: 'Tênis de Corrida Pro',
      description: 'Tênis profissional para corrida com tecnologia de amortecimento',
      price: 299.90,
      image: 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'calçados',
      available: true
    },
    {
      id: '2',
      name: 'Camiseta Dry-Fit XRun',
      description: 'Camiseta oficial XRun em tecido respirável',
      price: 79.90,
      image: 'https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'roupas',
      available: true
    },
    {
      id: '3',
      name: 'Relógio GPS Esportivo',
      description: 'Relógio com GPS integrado e monitor cardíaco',
      price: 899.90,
      image: 'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'eletrônicos',
      available: true
    },
    {
      id: '4',
      name: 'Shorts de Corrida',
      description: 'Shorts leve e confortável para corrida',
      price: 89.90,
      image: 'https://images.pexels.com/photos/7242908/pexels-photo-7242908.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'roupas',
      available: true
    },
    {
      id: '5',
      name: 'Mochila de Hidratação',
      description: 'Mochila com reservatório de água para corridas longas',
      price: 199.90,
      image: 'https://images.pexels.com/photos/1545743/pexels-photo-1545743.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'acessórios',
      available: true
    },
    {
      id: '6',
      name: 'Fone Bluetooth Sport',
      description: 'Fone sem fio resistente ao suor',
      price: 159.90,
      image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'eletrônicos',
      available: true
    },
    {
      id: '7',
      name: 'Garrafa Térmica 750ml',
      description: 'Garrafa térmica para manter a temperatura ideal',
      price: 49.90,
      image: 'https://images.pexels.com/photos/416978/pexels-photo-416978.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'acessórios',
      available: true
    },
    {
      id: '8',
      name: 'Kit Suplementos',
      description: 'Kit completo de suplementos para corredores',
      price: 129.90,
      image: 'https://images.pexels.com/photos/4099235/pexels-photo-4099235.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'suplementos',
      available: true
    },
    {
      id: '9',
      name: 'Boné XRun Performance',
      description: 'Boné com proteção UV e tecido respirável',
      price: 59.90,
      image: 'https://images.pexels.com/photos/1124465/pexels-photo-1124465.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'acessórios',
      available: true
    }
  ];

  const categories = [
    { id: 'all', name: 'Todos' },
    { id: 'roupas', name: 'Roupas' },
    { id: 'calçados', name: 'Calçados' },
    { id: 'eletrônicos', name: 'Eletrônicos' },
    { id: 'acessórios', name: 'Acessórios' },
    { id: 'suplementos', name: 'Suplementos' }
  ];

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentProducts = filteredProducts.slice(startIndex, startIndex + itemsPerPage);

  const handleAddToCart = (product: Product) => {
    addToCart(product);
    setIsCartOpen(true);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-purple-700 rounded-2xl p-8 text-white">
        <div className="text-center">
          <ShoppingCart className="h-16 w-16 mx-auto mb-4" />
          <h1 className="text-4xl font-bold mb-4">Loja XRun</h1>
          <p className="text-xl text-purple-100">Equipamentos e acessórios para sua corrida</p>
        </div>
      </div>

      {/* Category Filter */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center space-x-4 mb-4">
          <Filter className="h-5 w-5 text-gray-600" />
          <h2 className="text-xl font-bold text-gray-900">Categorias</h2>
        </div>
        <div className="flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => {
                setSelectedCategory(category.id);
                setCurrentPage(1);
              }}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                selectedCategory === category.id
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {currentProducts.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all"
          >
            <div className="relative">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-48 object-cover"
              />
              <div className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-lg">
                <Star className="h-4 w-4 text-yellow-500" />
              </div>
            </div>

            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h3>
              <p className="text-gray-600 mb-4 line-clamp-2">{product.description}</p>

              <div className="flex items-center justify-between mb-4">
                <div className="text-2xl font-bold text-purple-600">
                  R$ {product.price.toFixed(2).replace('.', ',')}
                </div>
                {product.available && (
                  <div className="flex items-center space-x-1 text-green-600">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm font-medium">Disponível</span>
                  </div>
                )}
              </div>

              <button
                onClick={() => handleAddToCart(product)}
                disabled={!product.available}
                className={`w-full py-3 px-4 rounded-lg font-semibold transition-all ${
                  product.available
                    ? 'bg-purple-600 text-white hover:bg-purple-700'
                    : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                }`}
              >
                {product.available ? 'Adicionar ao Carrinho' : 'Indisponível'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center space-x-2">
          <button
            onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
            disabled={currentPage === 1}
            className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Anterior
          </button>
          
          {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`px-4 py-2 rounded-lg ${
                currentPage === page
                  ? 'bg-purple-600 text-white'
                  : 'border border-gray-300 hover:bg-gray-50'
              }`}
            >
              {page}
            </button>
          ))}
          
          <button
            onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
            disabled={currentPage === totalPages}
            className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Próxima
          </button>
        </div>
      )}
    </div>
  );
};

export default Store;