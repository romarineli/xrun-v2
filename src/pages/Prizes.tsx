import React, { useEffect, useState } from 'react';
import { Gift, Star, ShoppingBag, Award, Shirt, Watch, Headphones, BanknoteX } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { apiFetch } from '../lib/api';

const Prizes: React.FC = () => {
  const { user, setUser } = useApp();
  const [selectedCategory, setSelectedCategory] = useState('all');
  // const [categories, setCategories] = useState([]);
  const [prizes, setPrizes] = useState([]);

  const iconsMap: Record<string, React.ComponentType<any>> = {
    Shirt,
    BanknoteX,
  };

  const prizes2 = [
    {
      id: 1,
      name: 'Camiseta XRun Exclusiva',
      description: 'Camiseta oficial XRun em tecido dry-fit',
      points: 500,
      image: 'https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'clothing',
      available: true,
      icon: Shirt
    },
    {
      id: 2,
      name: 'Relógio Esportivo',
      description: 'Relógio com GPS e monitor cardíaco',
      points: 2000,
      image: 'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'tech',
      available: true,
      icon: Watch
    },
    {
      id: 3,
      name: 'Fone Bluetooth Esportivo',
      description: 'Fone sem fio resistente ao suor',
      points: 800,
      image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'tech',
      available: true,
      icon: Headphones
    },
    {
      id: 4,
      name: 'Kit Hidratação',
      description: 'Garrafa térmica + suplementos',
      points: 300,
      image: 'https://images.pexels.com/photos/416978/pexels-photo-416978.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'accessories',
      available: true,
      icon: Gift
    },
    {
      id: 5,
      name: 'Tênis de Corrida Premium',
      description: 'Tênis profissional para corrida',
      points: 3000,
      image: 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'clothing',
      available: false,
      icon: Award
    },
    {
      id: 6,
      name: 'Mochila de Hidratação',
      description: 'Mochila com reservatório de água',
      points: 1200,
      image: 'https://images.pexels.com/photos/1545743/pexels-photo-1545743.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'accessories',
      available: true,
      icon: ShoppingBag
    }
  ];

  const categories = [
    { id: 'all', name: 'Todos', icon: Gift },
    { id: 'Camiseta', name: 'Roupas', icon: Shirt },
    { id: 'Assinatura', name: 'Assinatura', icon: BanknoteX }
  ];

  useEffect(() => {
      handlePrizes();
  }, [])

  const handlePrizes = async () => {
      const res = await apiFetch(`${import.meta.env.VITE_API}/prizes`);
      setPrizes(res.data);
      // console.log(prizes.data);
      // setAthletesAll(res.data);
      // const volume = (res.data.month || []).filter((athlete: any) => {
      //     const genderMatch = selectedGender === 'all' || athlete.gender === selectedGender;
      //     const ageMatch = selectedAgeGroup === 'all' || getAgeGroup(athlete.age) === selectedAgeGroup;
      //     return genderMatch && ageMatch;
      // });
      // const volume = res.data.month.length > 0 ? Math.round(res.data.month.reduce((sum: any, a: any) => sum + a.volume, 0) / res.data.month.length) : 0
              
      // setVolumeMensal(volume)
  }

  const filteredPrizes = selectedCategory === 'all' 
    ? prizes 
    : prizes.filter((prize: any) => prize.category.name === selectedCategory);

  const handleRedeem = (prize: typeof prizes[0]) => {
    // if (user && user.xrunPoints >= prize.points && prize.available) {
    //   const updatedUser = {
    //     ...user,
    //     xrunPoints: user.xrunPoints - prize.points
    //   };
    //   setUser(updatedUser);
    //   localStorage.setItem('xrun_user', JSON.stringify(updatedUser));
      
    //   // Show success message (in a real app, you'd handle this better)
    //   alert(`Parabéns! Você resgatou: ${prize.name}`);
    // }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-purple-700 rounded-2xl p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-4">Loja de Prêmios</h1>
            <p className="text-xl text-purple-100">Troque seus pontos XRUN por recompensas incríveis</p>
          </div>
          <div className="text-center">
            <div className="text-5xl font-bold mb-2">{user?.xrunPoints || 0}</div>
            <div className="text-purple-100">pontos disponíveis</div>
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Categorias</h2>
        <div className="flex flex-wrap gap-3">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
                  selectedCategory === category.id
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span className="font-medium">{category.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Prizes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPrizes.map((prize: any) => {
          const IconName = prize.category.icon;
          const Icon = iconsMap[IconName] || Award;
          const canAfford = (user?.xrunPoints || 0) >= prize.points;
          const canRedeem = canAfford && prize.stock > 0;

          return (
            <div
              key={prize.id}
              className={`bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden transition-all hover:shadow-lg ${
                !prize.available ? 'opacity-60' : ''
              }`}
            >
              <div className="relative">
                <img
                  src={prize.image}
                  alt={prize.name}
                  className="w-full h-48 object-cover"
                />
                {prize.stock === 0 && (
                  <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                    <span className="text-white font-semibold">Esgotado</span>
                  </div>
                )}
                <div className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-lg">
                  <Icon className="h-5 w-5 text-purple-600" />
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{prize.name}</h3>
                <p className="text-gray-600">{prize.description}</p>
                {
                  prize.name !== 'Mensalidade' ?
                  <p className="text-gray-600 mb-2">Modelo: {prize.model} - Tamanho: {prize.size}</p>
                  :
                  <p className="text-gray-600 mb-2">Um mês de assinatura XRUN</p>
                }

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <Star className="h-5 w-5 text-orange-500" />
                    <span className="text-2xl font-bold text-orange-600">{prize.points}</span>
                    <span className="text-gray-500">pontos</span>
                  </div>
                  {prize.stock > 0 && (
                    <div className="flex items-center space-x-1 text-green-600">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm font-medium">Disponível</span>
                    </div>
                  )}
                </div>

                <button
                  // onClick={() => handleRedeem(prize)}
                  disabled={!canRedeem}
                  className={`w-full py-3 px-4 rounded-lg font-semibold transition-all ${
                    canRedeem
                      ? 'bg-purple-600 text-white hover:bg-purple-700'
                      : !canAfford
                      ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                      : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  {prize.stock === 0
                    ? 'Esgotado'
                    : !canAfford
                    ? `Faltam ${prize.points - (user?.xrunPoints || 0)} pontos`
                    : 'Resgatar Prêmio'
                  }
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* How to Earn More Points */}
      <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl p-8">
        <div className="text-center">
          <Gift className="h-12 w-12 mx-auto text-blue-600 mb-4" />
          <h2 className="text-2xl font-bold text-blue-900 mb-4">Precisa de mais pontos?</h2>
          <p className="text-blue-700 mb-6">
            Complete seus treinos diários e conquiste achievements para ganhar mais XRUN Points!
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto">
            <div className="bg-white rounded-lg p-4">
              <div className="text-2xl font-bold text-blue-600">100-200</div>
              <div className="text-sm text-gray-600">pontos por treino</div>
            </div>
            <div className="bg-white rounded-lg p-4">
              <div className="text-2xl font-bold text-orange-600">50-1000</div>
              <div className="text-sm text-gray-600">pontos por conquista</div>
            </div>
            <div className="bg-white rounded-lg p-4">
              <div className="text-2xl font-bold text-green-600">500+</div>
              <div className="text-sm text-gray-600">bônus semanal</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Prizes;