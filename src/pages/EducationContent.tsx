import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useToast } from "../hooks/useToast";
import { ArrowLeft, Clock, BookOpen, Target, Heart, CheckSquare, Shield, Apple, Zap, CheckCheck } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { apiFetch } from '../lib/api';

const EducationContent: React.FC = () => {
  const { user, setUser } = useApp();
  const { success, error, info, warning } = useToast();
  const { slug } = useParams<{ slug: string }>();
  const [check, setCheck] = useState(false);
  const [content, setContent] = useState<any>([])

  const iconsMap: Record<string, React.ComponentType<any>> = {
    BookOpen,
    Target,
    CheckSquare,
    Shield,
    Apple,
    Zap
  };

  useEffect(() => {
    handleActivities();
  }, [])

  const handleActivities = async () => {
    const res = await apiFetch(`${import.meta.env.VITE_API}/education/${slug}`);
    if(res.clientsPoints.length === 0) {
      setTimeout(async () => {
        const read = await apiFetch(`${import.meta.env.VITE_API}/education/${res.id}`, {
          method: 'POST',
        });
        if(user && read.success) {
          setCheck(true);
          const updatedUser = { ...user, xrunPoints: read.points };
          setUser(updatedUser);
          success(`Parabéns você ganhou +${read.point} pontos XRUN!`);
        }
      }, res.duration * 60 * 1000);
    }
    setContent(res);
  }

  if (!content) {
    return (
      <div className="max-w-4xl mx-auto text-center py-20">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Conteúdo não encontrado</h1>
        <Link to="/education" className="text-blue-600 hover:text-blue-700">
          Voltar aos conteúdos
        </Link>
      </div>
    );
  }

  const IconName = content?.educationCategory?.icon;
  const Icon = iconsMap[IconName] || BookOpen;

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Back Button */}
      <Link
        to="/education"
        className="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-700 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Voltar aos conteúdos</span>
      </Link>

      {/* Header */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="relative">
          <img
            src={content.imagePost}
            alt={content.title}
            className="w-full h-64 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          <div className="absolute bottom-6 left-6 text-white">
            <div className="flex items-center space-x-2 mb-2">
              {
                content?.educationCategory &&
                <span className="bg-green-600 px-3 py-1 rounded-full text-sm font-medium">
                  {content?.educationCategory.name}
                </span>
              }
              <div className="flex items-center space-x-1">
                <Clock className="h-4 w-4" />
                <span className="text-sm">{content.duration} min</span>
              </div>
            </div>
            <h1 className="text-3xl font-bold">{content.title}</h1>
          </div>
          {
            check &&
            <div className="absolute top-6 left-6 bg-green-600/60 rounded-full p-3 shadow-lg">
              <CheckCheck className="h-6 w-6 text-white" />
            </div>
          }
          <div className="absolute top-6 right-6 bg-white rounded-full p-3 shadow-lg">
            <Icon className="h-6 w-6 text-green-600" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        <div 
          className="prose prose-lg max-w-none customContent"
          dangerouslySetInnerHTML={{ __html: content.content }}
        />
      </div>

      {/* Related Content */}
      <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-2xl p-8">
        <div className="text-center">
          <BookOpen className="h-12 w-12 mx-auto text-green-600 mb-4" />
          <h2 className="text-2xl font-bold text-green-900 mb-4">Continue Aprendendo</h2>
          <p className="text-green-700 mb-6">
            Explore mais conteúdos educacionais para aprimorar seus conhecimentos sobre corrida.
          </p>
          <Link
            to="/education"
            className="inline-flex items-center px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            Ver Todos os Conteúdos
            <ArrowLeft className="ml-2 h-4 w-4 rotate-180" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default EducationContent;