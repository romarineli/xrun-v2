import React from 'react';
import { Calendar, Clock, Target, Trophy, CheckCircle, PlayCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

const Dashboard: React.FC = () => {
  const { user, workouts, completeWorkout } = useApp();
  const [currentWeek, setCurrentWeek] = React.useState(1);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const options: Intl.DateTimeFormatOptions = { 
      day: 'numeric', 
      month: 'long', 
      year: 'numeric' 
    };
    return date.toLocaleDateString('pt-BR', options);
  };
  const getWorkoutTypeColor = (type: string) => {
    const colors = {
      intervalado: 'bg-red-100 text-red-800 border-red-200',
      fartlek: 'bg-orange-100 text-orange-800 border-orange-200',
      longão: 'bg-blue-100 text-blue-800 border-blue-200',
      recuperação: 'bg-green-100 text-green-800 border-green-200'
    };
    return colors[type as keyof typeof colors] || 'bg-gray-100 text-gray-800 border-gray-200';
  };

  const getWorkoutTypeIcon = (type: string) => {
    const icons = {
      intervalado: '⚡',
      fartlek: '🏃‍♂️',
      longão: '📏',
      recuperação: '🧘‍♂️'
    };
    return icons[type as keyof typeof icons] || '🏃‍♂️';
  };

  const weekWorkouts = workouts.filter(w => w.week === currentWeek);
  const completedWorkouts = workouts.filter(w => w.completed).length;
  const totalWorkouts = workouts.length;
  const weeklyProgress = (completedWorkouts / totalWorkouts) * 100;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Olá, {user?.name}!</h1>
            <p className="text-blue-100 text-lg">Pronto para os treinos de hoje?</p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold">{user?.targetDistance}</div>
            <div className="text-blue-100">Meta de distância</div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Treinos Concluídos</p>
              <p className="text-2xl font-bold text-gray-900">{completedWorkouts}/{totalWorkouts}</p>
            </div>
            <div className="p-3 bg-green-100 rounded-full">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Semana Atual</p>
              <p className="text-2xl font-bold text-gray-900">Semana {currentWeek}</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-full">
              <Calendar className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">XRun Points</p>
              <p className="text-2xl font-bold text-gray-900">{user?.xrunPoints || 0}</p>
            </div>
            <div className="p-3 bg-orange-100 rounded-full">
              <Trophy className="h-6 w-6 text-orange-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Progresso Semanal</p>
              <p className="text-2xl font-bold text-gray-900">{Math.round(weeklyProgress)}%</p>
            </div>
            <div className="p-3 bg-purple-100 rounded-full">
              <Target className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Week Navigation */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between">
          <button
            onClick={() => setCurrentWeek(prev => Math.max(1, prev - 1))}
            disabled={currentWeek === 1}
            className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Semana Anterior</span>
          </button>
          
          <h3 className="text-xl font-bold text-gray-900">Semana {currentWeek}</h3>
          
          <button
            onClick={() => setCurrentWeek(prev => prev + 1)}
            className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            <span>Próxima Semana</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Progresso da Semana {currentWeek}</h3>
          <span className="text-sm text-gray-500">{completedWorkouts} de {totalWorkouts} treinos</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div 
            className="bg-gradient-to-r from-blue-600 to-blue-700 h-3 rounded-full transition-all duration-300"
            style={{ width: `${weeklyProgress}%` }}
          ></div>
        </div>
      </div>

      {/* Weekly Workouts */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="p-6 border-b border-gray-100">
          <h3 className="text-xl font-semibold text-gray-900">Treinos da Semana {currentWeek}</h3>
          <p className="text-gray-500 mt-1">Seus treinos personalizados</p>
        </div>
        
        <div className="divide-y divide-gray-100">
          {weekWorkouts.map((workout) => (
            <div key={workout.id} className="p-6 hover:bg-gray-50 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-3">
                    <span className="text-2xl">{getWorkoutTypeIcon(workout.type)}</span>
                    <div>
                      <h4 className="font-semibold text-gray-900 text-lg">{workout.day}</h4>
                      <p className="text-blue-600 text-sm font-medium">{formatDate(workout.date)}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getWorkoutTypeColor(workout.type)}`}>
                      {workout.type.charAt(0).toUpperCase() + workout.type.slice(1)}
                    </span>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center text-gray-600">
                      <Clock className="h-4 w-4 mr-2" />
                      <span className="text-sm">Volume: {workout.volume}</span>
                    </div>
                    <p className="text-gray-700">{workout.description}</p>
                    <div className="flex items-center text-orange-600">
                      <Trophy className="h-4 w-4 mr-2" />
                      <span className="text-sm font-medium">{workout.points} pontos</span>
                    </div>
                  </div>
                </div>

                <div className="ml-6">
                  {workout.completed ? (
                    <div className="flex flex-col items-center text-green-600">
                      <CheckCircle className="h-8 w-8 mb-2" />
                      <span className="text-sm font-medium">Concluído</span>
                    </div>
                  ) : (
                    <button
                      onClick={() => completeWorkout(workout.id)}
                      className="flex flex-col items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      <PlayCircle className="h-6 w-6 mb-1" />
                      <span className="text-sm font-medium">Iniciar</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;