import React from 'react';
import { Trophy, Target, Star, Gift, Zap, Award, TrendingUp } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

const Fidelity: React.FC = () => {
  const { user, workouts } = useApp();

  const completedWorkouts = workouts.filter(w => w.completed).length;
  const totalPoints = user?.xrunPoints || 0;
  const nextRewardThreshold = 500;
  const progressToNext = (totalPoints / nextRewardThreshold) * 100;

  const achievements = [
    {
      id: 1,
      title: 'Primeiro Treino',
      description: 'Complete seu primeiro treino',
      points: 50,
      icon: Target,
      completed: completedWorkouts >= 1,
      progress: Math.min(completedWorkouts, 1)
    },
    {
      id: 2,
      title: 'Semana Completa',
      description: 'Complete todos os treinos de uma semana',
      points: 200,
      icon: Star,
      completed: false, // Mock
      progress: 0.6
    },
    {
      id: 3,
      title: 'Streak de 7 dias',
      description: 'Treine por 7 dias consecutivos',
      points: 300,
      icon: Zap,
      completed: false,
      progress: 0.3
    },
    {
      id: 4,
      title: 'Maratonista',
      description: 'Complete 50 treinos',
      points: 1000,
      icon: Award,
      completed: false,
      progress: completedWorkouts / 50
    }
  ];

  const recentActivities = [
    {
      id: 1,
      type: 'workout',
      title: 'Treino de Recuperação Concluído',
      points: 100,
      date: '2025-01-22',
      icon: Target
    },
    {
      id: 2,
      type: 'achievement',
      title: 'Conquista: Primeiro Treino',
      points: 50,
      date: '2025-01-20',
      icon: Trophy
    }
  ];

  const weeklyStats = {
    workoutsCompleted: completedWorkouts,
    pointsEarned: 250,
    streak: 3,
    weeklyGoal: 3
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-4">XRUN Points</h1>
            <p className="text-xl text-orange-100">Sistema de recompensas por treinos</p>
          </div>
          <div className="text-center">
            <div className="text-5xl font-bold mb-2">{totalPoints}</div>
            <div className="text-orange-100">pontos totais</div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Treinos Concluídos</p>
              <p className="text-2xl font-bold text-gray-900">{weeklyStats.workoutsCompleted}</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-full">
              <Target className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Pontos Esta Semana</p>
              <p className="text-2xl font-bold text-gray-900">{weeklyStats.pointsEarned}</p>
            </div>
            <div className="p-3 bg-orange-100 rounded-full">
              <TrendingUp className="h-6 w-6 text-orange-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Sequência Atual</p>
              <p className="text-2xl font-bold text-gray-900">{weeklyStats.streak} dias</p>
            </div>
            <div className="p-3 bg-green-100 rounded-full">
              <Zap className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Meta Semanal</p>
              <p className="text-2xl font-bold text-gray-900">{weeklyStats.workoutsCompleted}/{weeklyStats.weeklyGoal}</p>
            </div>
            <div className="p-3 bg-purple-100 rounded-full">
              <Star className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Progress to Next Reward */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Progresso para Próxima Recompensa</h2>
            
            <div className="mb-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-600">Próximo prêmio em {nextRewardThreshold - totalPoints} pontos</span>
                <span className="text-orange-600 font-semibold">{totalPoints}/{nextRewardThreshold}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-4">
                <div 
                  className="bg-gradient-to-r from-orange-500 to-orange-600 h-4 rounded-full transition-all duration-300"
                  style={{ width: `${Math.min(progressToNext, 100)}%` }}
                ></div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-orange-50 to-orange-100 rounded-xl p-6">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-orange-500 rounded-full">
                  <Gift className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-orange-800">Próxima Recompensa</h3>
                  <p className="text-orange-700">Camiseta XRun Exclusiva</p>
                </div>
              </div>
            </div>
          </div>

          {/* Achievements */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Conquistas</h2>
            
            <div className="space-y-4">
              {achievements.map((achievement) => {
                const Icon = achievement.icon;
                return (
                  <div
                    key={achievement.id}
                    className={`p-6 rounded-xl border-2 transition-all ${
                      achievement.completed
                        ? 'border-green-200 bg-green-50'
                        : 'border-gray-200 bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className={`p-3 rounded-full ${
                          achievement.completed
                            ? 'bg-green-500'
                            : 'bg-gray-400'
                        }`}>
                          <Icon className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <h3 className={`font-semibold ${
                            achievement.completed ? 'text-green-800' : 'text-gray-700'
                          }`}>
                            {achievement.title}
                          </h3>
                          <p className={`text-sm ${
                            achievement.completed ? 'text-green-600' : 'text-gray-500'
                          }`}>
                            {achievement.description}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className={`text-lg font-bold ${
                          achievement.completed ? 'text-green-600' : 'text-gray-500'
                        }`}>
                          +{achievement.points}
                        </div>
                        <div className="text-xs text-gray-500">pontos</div>
                      </div>
                    </div>
                    
                    {!achievement.completed && achievement.progress > 0 && (
                      <div className="mt-4">
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${achievement.progress * 100}%` }}
                          ></div>
                        </div>
                        <p className="text-xs text-gray-500 mt-1">
                          {Math.round(achievement.progress * 100)}% concluído
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="space-y-8">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Atividade Recente</h3>
            
            <div className="space-y-4">
              {recentActivities.map((activity) => {
                const Icon = activity.icon;
                return (
                  <div key={activity.id} className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                    <div className={`p-2 rounded-full ${
                      activity.type === 'achievement' ? 'bg-orange-100' : 'bg-blue-100'
                    }`}>
                      <Icon className={`h-4 w-4 ${
                        activity.type === 'achievement' ? 'text-orange-600' : 'text-blue-600'
                      }`} />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900 text-sm">{activity.title}</p>
                      <p className="text-xs text-gray-500">
                        {new Date(activity.date).toLocaleDateString('pt-BR')}
                      </p>
                    </div>
                    <div className="text-orange-600 font-semibold text-sm">
                      +{activity.points}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* How to Earn Points */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Como Ganhar Pontos</h3>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Target className="h-5 w-5 text-blue-600" />
                  <span className="text-sm font-medium text-blue-800">Treino Recuperação</span>
                </div>
                <span className="text-blue-600 font-semibold">100 pts</span>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Zap className="h-5 w-5 text-orange-600" />
                  <span className="text-sm font-medium text-orange-800">Treino Intervalado</span>
                </div>
                <span className="text-orange-600 font-semibold">150 pts</span>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Award className="h-5 w-5 text-green-600" />
                  <span className="text-sm font-medium text-green-800">Treino Longão</span>
                </div>
                <span className="text-green-600 font-semibold">200 pts</span>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Trophy className="h-5 w-5 text-purple-600" />
                  <span className="text-sm font-medium text-purple-800">Conquistas</span>
                </div>
                <span className="text-purple-600 font-semibold">50-1000 pts</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Fidelity;