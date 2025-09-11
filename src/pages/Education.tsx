import React, {useState, useEffect} from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Clock, ArrowRight, Target, Heart, CheckSquare, Shield, Apple, Zap, Check, CheckCheck } from 'lucide-react';
import { apiFetch } from '../lib/api';

const Education: React.FC = () => {
  const [contents, setContents] = useState<any>([])

  const iconsMap: Record<string, React.ComponentType<any>> = {
    BookOpen,
    Target,
    CheckSquare,
    Shield,
    Apple,
    Zap
  };

  const categories = ['Todos', 'Treinamento', 'Prevenção', 'Iniciante', 'Nutrição', 'Preparação'];
  const [selectedCategory, setSelectedCategory] = useState('Todos');

  useEffect(() => {
    handleActivities();
  }, [])

  const handleActivities = async () => {
    const res = await apiFetch(`${import.meta.env.VITE_API}/education`);
    setContents(res.items);
  }

  const filteredContents = selectedCategory === 'Todos' 
    ? contents 
    : contents.filter((content: any) => content?.educationCategory?.name === selectedCategory);

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-2xl p-8 text-white">
        <div className="text-center">
          <BookOpen className="h-16 w-16 mx-auto mb-4" />
          <h1 className="text-4xl font-bold mb-4">Conteúdos Educacionais</h1>
          <p className="text-xl text-green-100">Aprenda com nossos especialistas e melhore sua performance</p>
        </div>
      </div>

      {/* Category Filter */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Categorias</h2>
        <div className="flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                selectedCategory === category
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredContents.map((content: any) => {
          const IconName = content?.educationCategory?.icon;
          const Icon = iconsMap[IconName] || BookOpen;
          return (
            <Link
              key={content.id}
              to={`/education/${content.slug}`}
              className="group bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300"
            >
              <div className="relative">
                <img
                  src={content.image}
                  alt={content.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute bottom-4 right-4 bg-white rounded-full p-2 shadow-lg">
                  <Icon className="h-5 w-5 text-green-600" />
                </div>
                {
                  content.clientsPoints.length > 0 &&
                  <div className="absolute top-4 left-4 bg-green-600/60 rounded-full p-2 shadow-lg">
                    <CheckCheck className="h-5 w-5 text-white" />
                  </div>
                }
                <div className="absolute bottom-4 left-4">
                  <span className="bg-green-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                    {content?.educationCategory?.name}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-green-600 transition-colors">
                  {content.title}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-2">
                  {content.description}
                </p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-gray-500">
                    <Clock className="h-4 w-4" />
                    <span className="text-sm">{content.duration} min</span>
                  </div>
                  <div className="flex items-center space-x-2 text-green-600 group-hover:translate-x-1 transition-transform">
                    <span className="text-sm font-medium">Ler mais</span>
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Featured Section */}
      <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl p-8">
        <div className="text-center">
          <Target className="h-12 w-12 mx-auto text-blue-600 mb-4" />
          <h2 className="text-2xl font-bold text-blue-900 mb-4">Novo Conteúdo Todo Mês</h2>
          <p className="text-blue-700 mb-6">
            Nossa equipe de especialistas está sempre criando novos conteúdos para ajudar você a alcançar seus objetivos na corrida.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto">
            <div className="bg-white rounded-lg p-4">
              <div className="text-2xl font-bold text-blue-600">5+</div>
              <div className="text-sm text-gray-600">artigos disponíveis</div>
            </div>
            <div className="bg-white rounded-lg p-4">
              <div className="text-2xl font-bold text-green-600">5+</div>
              <div className="text-sm text-gray-600">especialistas</div>
            </div>
            <div className="bg-white rounded-lg p-4">
              <div className="text-2xl font-bold text-orange-600">100+</div>
              <div className="text-sm text-gray-600">corredores ajudados</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Education;