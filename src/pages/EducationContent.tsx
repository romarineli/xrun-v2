import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Clock, BookOpen, Target, Heart, CheckSquare, Shield, Apple, Zap } from 'lucide-react';

const EducationContent: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();

  const contents = {
    'treino-hibrido-4-semanas': {
      title: 'Treino Híbrido - Plano de 4 Semanas',
      duration: '15 min',
      icon: Target,
      category: 'Treinamento',
      image: 'https://images.pexels.com/photos/416809/pexels-photo-416809.jpeg?auto=compress&cs=tinysrgb&w=800',
      content: `
        <h2>Introdução ao Treino Híbrido</h2>
        <p>O treino híbrido combina corrida com exercícios funcionais para maximizar seus resultados e criar um condicionamento físico mais completo.</p>
        
        <h3>Semana 1: Base</h3>
        <ul>
          <li>3x corrida leve (20-30 min)</li>
          <li>2x treino funcional (30 min)</li>
          <li>1x descanso ativo</li>
        </ul>
        
        <h3>Semana 2: Intensidade</h3>
        <ul>
          <li>2x corrida intervalada</li>
          <li>2x treino de força</li>
          <li>1x corrida longa</li>
          <li>1x descanso</li>
        </ul>
        
        <h3>Semana 3: Volume</h3>
        <ul>
          <li>4x corrida variada</li>
          <li>2x treino funcional</li>
          <li>1x descanso ativo</li>
        </ul>
        
        <h3>Semana 4: Recuperação</h3>
        <ul>
          <li>2x corrida leve</li>
          <li>2x alongamento/yoga</li>
          <li>3x descanso</li>
        </ul>
      `
    },
    'prevencao-lesoes-corrida': {
      title: 'Corrida e Lesões: Como Prevenir',
      duration: '12 min',
      icon: Shield,
      category: 'Prevenção',
      image: 'https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=800',
      content: `
        <h2>Prevenção de Lesões na Corrida</h2>
        <p>A prevenção é sempre melhor que o tratamento. Aprenda estratégias essenciais para manter-se livre de lesões.</p>
        
        <h3>Principais Causas de Lesões</h3>
        <ul>
          <li>Aumento súbito de volume ou intensidade</li>
          <li>Técnica inadequada de corrida</li>
          <li>Calçado inadequado ou desgastado</li>
          <li>Falta de fortalecimento muscular</li>
        </ul>
        
        <h3>Estratégias de Prevenção</h3>
        <ul>
          <li>Progressão gradual no treinamento</li>
          <li>Aquecimento e alongamento adequados</li>
          <li>Fortalecimento muscular regular</li>
          <li>Descanso e recuperação</li>
        </ul>
      `
    },
    'checklist-corredor-iniciante': {
      title: 'Checklist do Corredor Iniciante',
      duration: '10 min',
      icon: CheckSquare,
      category: 'Iniciante',
      image: 'https://images.pexels.com/photos/2402777/pexels-photo-2402777.jpeg?auto=compress&cs=tinysrgb&w=800',
      content: `
        <h2>Guia Completo para Iniciantes</h2>
        <p>Tudo que você precisa saber antes de começar sua jornada na corrida.</p>
        
        <h3>Equipamentos Essenciais</h3>
        <ul>
          <li>✓ Tênis adequado para corrida</li>
          <li>✓ Roupas confortáveis e respiráveis</li>
          <li>✓ Relógio ou app para monitoramento</li>
          <li>✓ Garrafa de água</li>
        </ul>
        
        <h3>Primeiros Passos</h3>
        <ul>
          <li>✓ Consulta médica</li>
          <li>✓ Definir objetivos realistas</li>
          <li>✓ Começar devagar</li>
          <li>✓ Estabelecer rotina</li>
        </ul>
      `
    },
    'guia-prevencao-lesoes': {
      title: 'Guia Prático para Prevenir Lesões',
      duration: '18 min',
      icon: Heart,
      category: 'Prevenção',
      image: 'https://images.pexels.com/photos/7991225/pexels-photo-7991225.jpeg?auto=compress&cs=tinysrgb&w=800',
      content: `
        <h2>Exercícios e Técnicas de Prevenção</h2>
        <p>Exercícios específicos e técnicas para fortalecer seu corpo e evitar lesões comuns na corrida.</p>
        
        <h3>Fortalecimento do Core</h3>
        <ul>
          <li>Prancha frontal e lateral</li>
          <li>Exercícios de estabilidade</li>
          <li>Trabalho de glúteos</li>
        </ul>
        
        <h3>Mobilidade e Flexibilidade</h3>
        <ul>
          <li>Alongamento dinâmico pré-treino</li>
          <li>Alongamento estático pós-treino</li>
          <li>Exercícios de mobilidade articular</li>
        </ul>
      `
    },
    'nutricao-pre-pos-treino': {
      title: 'Guia de Nutrição Pré e Pós-Treino',
      duration: '14 min',
      icon: Apple,
      category: 'Nutrição',
      image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800',
      content: `
        <h2>Alimentação Estratégica para Corredores</h2>
        <p>Aprenda como otimizar sua alimentação para melhorar performance e acelerar a recuperação.</p>
        
        <h3>Pré-Treino (1-2h antes)</h3>
        <ul>
          <li>Carboidratos de fácil digestão</li>
          <li>Hidratação adequada</li>
          <li>Evitar fibras e gorduras</li>
        </ul>
        
        <h3>Pós-Treino (até 30min)</h3>
        <ul>
          <li>Proteínas para recuperação muscular</li>
          <li>Carboidratos para reposição de glicogênio</li>
          <li>Reidratação</li>
        </ul>
      `
    },
    'aquecimento-alongamento': {
      title: 'Guia de Aquecimento e Alongamento',
      duration: '16 min',
      icon: Zap,
      category: 'Preparação',
      image: 'https://images.pexels.com/photos/4056723/pexels-photo-4056723.jpeg?auto=compress&cs=tinysrgb&w=800',
      content: `
        <h2>Rotinas Essenciais de Preparação</h2>
        <p>Rotinas de aquecimento e alongamento para preparar e recuperar seu corpo adequadamente.</p>
        
        <h3>Aquecimento (10-15 min)</h3>
        <ul>
          <li>Caminhada progressiva</li>
          <li>Exercícios dinâmicos</li>
          <li>Ativação muscular</li>
          <li>Elevação gradual da frequência cardíaca</li>
        </ul>
        
        <h3>Alongamento Pós-Treino</h3>
        <ul>
          <li>Panturrilha e sóleo</li>
          <li>Quadríceps e isquiotibiais</li>
          <li>Glúteos e quadril</li>
          <li>Flexores do quadril</li>
        </ul>
      `
    }
  };

  const content = slug ? contents[slug as keyof typeof contents] : null;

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

  const Icon = content.icon;

  return (
    <div className="max-w-4xl mx-auto space-y-8">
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
            src={content.image}
            alt={content.title}
            className="w-full h-64 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          <div className="absolute bottom-6 left-6 text-white">
            <div className="flex items-center space-x-2 mb-2">
              <span className="bg-green-600 px-3 py-1 rounded-full text-sm font-medium">
                {content.category}
              </span>
              <div className="flex items-center space-x-1">
                <Clock className="h-4 w-4" />
                <span className="text-sm">{content.duration}</span>
              </div>
            </div>
            <h1 className="text-3xl font-bold">{content.title}</h1>
          </div>
          <div className="absolute top-6 right-6 bg-white rounded-full p-3 shadow-lg">
            <Icon className="h-6 w-6 text-green-600" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        <div 
          className="prose prose-lg max-w-none"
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