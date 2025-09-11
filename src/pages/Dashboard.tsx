import React, { useCallback, useEffect, useState } from 'react';
import { Calendar, Clock, Target, Trophy, CheckCircle, ChevronLeft, ChevronRight, ClockAlert, CircleOffIcon, Medal, Anvil, Banana, Siren, CircleCheckBig, CircleOff, CircleX, PlayCircle } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { useToast } from "../hooks/useToast";
import { apiFetch } from '../lib/api';
import { Link } from 'react-router-dom';

const Dashboard: React.FC = () => {
  const { user, setUser, workouts, setWorkouts, currentWeek, completeWorkout } = useApp();
  const { success, error, info, warning } = useToast();
  const [loading, setLoading] = useState(false);
  const [week, setWeek] = useState({start: '', end: '', dayStart: new Date()});
  // const [startDate, setStartDate] = useState<Date>(getStartOfWeek());
  const [dayOfWeek, setDayOfWeek] = useState(1);
  const [maxWeek, setMaxWeek] = useState(1);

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
      Intervalado: 'bg-red-100 text-red-800 border-red-200',
      Fartlek: 'bg-orange-100 text-orange-800 border-orange-200',
      Longão: 'bg-blue-100 text-blue-800 border-blue-200',
      Regenerativo: 'bg-green-100 text-green-800 border-green-200',
      'Tempo Run': 'bg-yellow-100 text-yellow-800 border-yellow-200'
    };
    return colors[type as keyof typeof colors] || 'bg-gray-100 text-gray-800 border-gray-200';
  };

  const getWorkoutTypeIcon = (type: string) => {
    const icons = {
      Intervalado: '⚡',
      Fartlek: '🏃‍♂️',
      Longão: '💪',
      Regenerativo: '🧘‍♂️',
      'Tempo Run': '🕔',
      'Teste 12 Minutos': '📝',
    };
    return icons[type as keyof typeof icons] || '🏃‍♂️';
  };

  useEffect(() => {
    handleActivities();
  }, [])

  const handleActivities = async () => {
    if(user?.stravaConnected) {
      info('Sincronizando atividades com Strava, aguarde...');
      const strava = await apiFetch(`${import.meta.env.VITE_API}/strava/activities`);
      strava.syncData.forEach((work: any, index: number) => {
        setTimeout(() => {
          if(work.scored) {
            success(`Treino ${work.activityName} em ${work.planDate} concluído, parabéns você ganhou +${work.points} pontos XRUN!`);
          } else if(!work.scored) {
            if(work.points > 0) {
              warning(`Treino ${work.activityName} em ${work.planDate} concluído parcialmente, você ganhou +${work.points} pontos XRUN!`);
            } else {
              error(`Treino ${work.activityName} em ${work.planDate} perdido, você perdeu ${work.points} pontos XRUN!`);
            }
          }
        }, 1000 * index);
      });
      if(user) {
        const updatedUser = { ...user, xrunPoints: strava.points };
        setUser(updatedUser);
      }
    }
  }

  const fetchPlans = useCallback(async (start: string, end: string) => {
    setLoading(true);
    const res = await apiFetch(`${import.meta.env.VITE_API}/clients/plan/${(start)}/${(end)}`);
    setWorkouts(res?.data || []);
    setDayOfWeek(res.weekNumber)
    setMaxWeek(res.totalWeeks)
    setLoading(false);
    if(user) {
      const updatedUser = { ...user, xrunPoints: res.points, photo: res.photo };
      setUser(updatedUser);
    }
  }, []);

  useEffect(() => {
    const { startDate, endDate, start, end } = currentWeek();
    const s = new Intl.DateTimeFormat('pt-BR').format(start)
    const e = new Intl.DateTimeFormat('pt-BR').format(end)
    setWeek({start: s, end: e, dayStart: start});
    fetchPlans(startDate, endDate);
  }, [])

  const goToPreviousWeek = (day: any) => {
    const prevStart = new Date(day);
    prevStart.setDate(prevStart.getDate() - 7);
    const { startDate, endDate, start, end } = currentWeek(prevStart);
    const s = new Intl.DateTimeFormat('pt-BR').format(start)
    const e = new Intl.DateTimeFormat('pt-BR').format(end)
    setWeek({start: s, end: e, dayStart: start});
    fetchPlans(startDate, endDate);
  };

  const goToNextWeek = (day: any) => {
    const nextStart = new Date(day);
    nextStart.setDate(nextStart.getDate() + 7);
    const { startDate, endDate, start, end } = currentWeek(nextStart);
    const s = new Intl.DateTimeFormat('pt-BR').format(start)
    const e = new Intl.DateTimeFormat('pt-BR').format(end)
    setWeek({start: s, end: e, dayStart: start});
    fetchPlans(startDate, endDate);
  };

  // const weekWorkouts = workouts.filter(w => w.week === currentWeek);
  const completedWorkouts = workouts.filter(w => w.done).length;
  const totalWorkouts = workouts.length;
  const weeklyProgress = (completedWorkouts / totalWorkouts) * 100;

  return (
    <div className="max-w-7xl mx-auto space-y-8">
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
              <p className="text-2xl font-bold text-gray-900">Semana {dayOfWeek}</p>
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
              {
                workouts.length > 0 ?
                <p className="text-2xl font-bold text-gray-900">{Math.round(weeklyProgress)}%</p>
                :
                <p className="text-2xl font-bold text-gray-900">0%</p>
              }
            </div>
            <div className="p-3 bg-purple-100 rounded-full">
              <Target className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Week Navigation */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
        <div className="flex items-center justify-between">
          <button
            onClick={() => goToPreviousWeek(week.dayStart)}
            disabled={dayOfWeek === 1}
            className="flex items-center space-x-2 px-2 py-2 text-gray-600 hover:text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Anterior</span>
          </button>
          
          <h3 className="text-xl font-bold text-gray-900">Semana {dayOfWeek}</h3>
          
          <button
            onClick={() => goToNextWeek(week.dayStart)}
            disabled={dayOfWeek === maxWeek}
            className="flex items-center space-x-2 px-2 py-2 text-gray-600 hover:text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <span>Próxima</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Progresso da Semana</h3>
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
          <h3 className="text-xl font-semibold text-gray-900">Treinos da Semana {week.start} à {week.end}</h3>
          <p className="text-gray-500 mt-1">Seus treinos personalizados</p>
        </div>
        
        <div className="divide-y divide-gray-100">
          {workouts.map((workout) => (
            <div key={workout.id} className="p-6 hover:bg-gray-50 transition-colors">
              <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-3">
                    <span className="text-2xl">{getWorkoutTypeIcon(workout.type)}</span>
                    <div>
                      <h4 className="font-semibold text-gray-900 text-lg">{workout.dayWeekly}</h4>
                      <p className="text-blue-600 text-sm font-medium">{formatDate(workout.day)}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getWorkoutTypeColor(workout.type)}`}>
                      {workout.type.charAt(0).toUpperCase() + workout.type.slice(1)}
                    </span>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex flex-col gap-1 text-gray-600 mb-6">
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 mr-2" />
                        <span className="text-sm">Volume Proposto: {workout.volume}</span>
                      </div>
                      {
                        workout.sync &&
                        <div className="flex items-center">
                          <CircleCheckBig className="h-4 w-4 mr-2" />
                          <span className="text-sm">Volume Realizado: {workout.distance}Km</span>
                        </div>
                      }
                    </div>
                    {/* <p className="text-gray-700">{workout.description}</p> */}
                    <div 
                      className="text-gray-700 flex flex-col gap-2 customContentWork"
                      dangerouslySetInnerHTML={{ __html: workout.description }}
                    />
                    {
                      workout.sync &&
                      <div className={`flex items-center ${workout.scored ? `text-green-600` : workout.done ? `text-yellow-500` : `text-red-600`}`}>
                        {
                          workout.scored ?
                          <Medal className="h-4 w-4 mr-2" />
                          :
                          workout.done ?
                          <Banana className="h-4 w-4 mr-2" />
                          :
                          <Siren className="h-4 w-4 mr-2" />
                        }
                        <span className="text-sm font-medium">{workout.points} pontos</span>
                      </div>
                    }
                  </div>
                </div>

                <div>
                  {
                    workout.done ?
                    <div className="flex flex-col items-center text-green-600">
                      <CheckCircle className="h-8 w-8 mb-2" />
                      <span className="text-sm font-medium">Concluído</span>
                    </div>
                    : workout.type === 'Teste 12 Minutos' ?
                    <Link
                      to={'/test'}
                    >
                      <button
                        className="flex flex-col items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        <PlayCircle className="h-6 w-6 mb-1" />
                        <span className="text-sm font-medium">Iniciar</span>
                      </button>
                    </Link>
                    : !workout.sync ?
                    <div className="flex flex-col items-center text-blue-600">
                      <ClockAlert className="h-8 w-8 mb-2" />
                      <span className="text-sm font-medium">Proposto</span>
                    </div>
                    :
                    <div className="flex flex-col items-center text-red-600">
                      <CircleX className="h-8 w-8 mb-2" />
                      <span className="text-sm font-medium">Perdido</span>
                    </div>
                  }
                </div>
              </div>
            </div>
          ))}
          {
            workouts.length === 0 &&
            <div className="text-center p-8">
              <CircleOffIcon className="h-12 w-12 mx-auto text-red-600 mb-4" />
              <h2 className="text-2xl font-bold text-red-700 mb-4">Você ainda não tem treinos para esta semana</h2>
            </div>
          }
        </div>
      </div>
    </div>
  );
};

export default Dashboard;