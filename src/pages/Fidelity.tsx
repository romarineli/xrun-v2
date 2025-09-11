import React, { useEffect, useState } from 'react';
import { useToast } from "../hooks/useToast";
import { 
  Trophy, 
  Target,
  Star,
  Zap,
  Award,
  TrendingUp,
  Medal,
  BookOpenCheck,
  Banana,
  Siren,
  Banknote,
  ThumbsUp,
  UserRoundPlus,
  CalendarCheck,
  CalendarCheck2,
  Infinity,
  Crown,
  Landmark,
  Mountain,
  Flame,
  Clock,
  Calendar,
  Footprints,
  MountainSnow,
  Baby,
  Dumbbell,
  CreditCard,
  ShoppingCart,
  Shirt,
  UserCheck,
  BellRing,
  MessageCircleMore,
  Camera,
  ImageUp
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { apiFetch } from '../lib/api';

const Fidelity: React.FC = () => {
  const { user, setUser, workouts } = useApp();
  const { success, error, info, warning } = useToast();
  const [actions, setActions] = useState([])
  const [achievements, setAchievements] = useState([])
  const [work, setWork] = useState(0)
  const [week, setWeek] = useState(0)
  const [sequence, setSequence] = useState(0)
  const [meta, setMeta] = useState({weeklyGoal: 7, completed: 0})
  const [recents, setRecents] = useState([])
  const [levels, setLevels] = useState<any>({nextRewardThreshold: 0, nextLevel: '', nextLevelPoints: 0, progressToNext: 0, currentLevel: '', currentLevelDescription: '', currentLevelPhrase: '', currentLevelIcon: Star})

  const totalPoints = user?.xrunPoints || 0;

  const iconsMap: Record<string, React.ComponentType<any>> = {
    Award,
    BookOpenCheck,
    Medal,
    Banana,
    Siren,
    Banknote, 
    UserRoundPlus,
    ThumbsUp,
    Zap,
    Star,
    Target,
    CalendarCheck,
    CalendarCheck2,
    Infinity,
    Crown,
    Landmark,
    Mountain,
    Flame,
    Clock,
    Calendar,
    Footprints,
    Trophy,
    MountainSnow,
    Baby,
    Dumbbell,
    CreditCard,
    ShoppingCart,
    Shirt,
    UserCheck,
    MessageCircleMore
  };

  useEffect(() => {
    handleActivities();
    handleWorkouts();
    handlePointsWeek();
    handleSequence();
    handleMeta();
    handleRecents();
  }, [])

  useEffect(() => {
    if(user) {
      handleLevel(user.xrunPoints);
    }
  }, [])

  const handleActivities = async () => {
    const res = await apiFetch(`${import.meta.env.VITE_API}/fidelity/actions`);
    setActions(res.data);
  }
  
  const handleAchievements = async (level: number) => {
    const res = await apiFetch(`${import.meta.env.VITE_API}/fidelity/achievements/${level}`);
    if(user) {
      const updatedUser = { ...user, xrunPoints: res.points };
      setUser(updatedUser);
    }
    setAchievements(res.data);
    res.data.forEach((achievements: any, index: number) => {
      if(achievements.completedNow) {
        setTimeout(() => {
          success(`Conquista ${achievements.name} desbloqueada, parabéns você ganhou +${achievements.completedPoints} pontos XRUN!`);
        }, 1000 * index);
      }
    });
  }
  
  const handleWorkouts = async () => {
    const res = await apiFetch(`${import.meta.env.VITE_API}/fidelity/workouts`);
    setWork(res.data);
  }
  
  const handlePointsWeek = async () => {
    const res = await apiFetch(`${import.meta.env.VITE_API}/fidelity/week`);
    setWeek(res.data);
  }

  const handleSequence = async () => {
    const res = await apiFetch(`${import.meta.env.VITE_API}/fidelity/sequence`);
    setSequence(res.data);
  }
  
  const handleMeta = async () => {
    const res = await apiFetch(`${import.meta.env.VITE_API}/fidelity/meta`);
    setMeta(res.data);
  }

  const handleRecents = async () => {
    const res = await apiFetch(`${import.meta.env.VITE_API}/fidelity/recents`);
    setRecents(res.items);
  }
  
  const handleLevel = async (pointsUser: number) => {
    const res = await apiFetch(`${import.meta.env.VITE_API}/fidelity/level`);
    const sortedLevels = [...res.data].sort((a, b) => a.points - b.points);
    // Encontrar nível atual
    let currentLevel = sortedLevels[0];
    let nextLevel = null;
    let totalPointsUser = pointsUser

    for (let i = 0; i < sortedLevels.length; i++) {
      if (totalPointsUser >= sortedLevels[i].points) {
        currentLevel = sortedLevels[i];
        nextLevel = sortedLevels[i + 1] || null;
      } else {
        break;
      }
    }

    // Se não houver próximo, significa que está no último nível
    if (!nextLevel) {
      nextLevel = null;
    }
    const pointsToNext = nextLevel ? nextLevel.points - totalPointsUser : 0;

    const progressToNext = pointsToNext > 0 ? (totalPointsUser / nextLevel.points) * 100 : 100;
    const IconName = currentLevel.icon;
    const Icon = iconsMap[IconName] || Award;
    const updatedLevel = { ...levels, nextRewardThreshold: pointsToNext, nextLevel: nextLevel?.name ?? '', nextLevelPoints: nextLevel?.points ?? 0, progressToNext: progressToNext, currentLevel: currentLevel.name, currentLevelDescription: currentLevel.description, currentLevelPhrase: currentLevel.phrase, currentLevelIcon: Icon };

    handleAchievements(currentLevel.id);
    setLevels(updatedLevel)
  }

  const handleSocialValidation = async (activity: string) => {
    if(user) {
      let updatedUser = {...user};
      if(activity === 'strava') {
        if(user?.stravaConnected) {
          info('Validando informações, aguarde...');
          const res = await apiFetch(`${import.meta.env.VITE_API}/strava/checkClub`);
          if(res.success) {
            if(res.club) {
              updatedUser = { ...user, xrunPoints: user.xrunPoints + res.points, stravaClube: true };
              success(`Parabéns você ganhou +${res.points} pontos XRUN!`);
            } else {
              updatedUser = { ...user, stravaClube: true };
              info('Você já recebeu os pontos por ser membro do clube XRUN.');
            }
          } else {
            error('Não encontramos sua participação no clube, verifique se você entrou no grupo do Strava');
            window.open('https://www.strava.com/clubs/1690782', '_blank');
          }
        } else {
          warning('Para validar essa atividade você precisa conectar sua conta com o Strava');
        }
      }
      if(activity === 'instagram') {
        if(user?.instagramProfile) {
          info('Validando informações, aguarde...');
          const res = await apiFetch(`${import.meta.env.VITE_API}/fidelity/checkInstagram`);
          if(res.success) {
            if(res.club) {
              updatedUser = { ...user, xrunPoints: user.xrunPoints + res.points, instagramClube: true };
              success(`Parabéns você ganhou +${res.points} pontos XRUN!`);
            } else {
              updatedUser = { ...user, instagramClube: true };
              info('Você já recebeu os pontos por ser seguir o instagram da XRUN.');
            }
          } else {
            error('Não encontramos identifcamos que você segue o perfil da XRUN no Instagram, verifique se você está seguindo.');
            window.open('https://www.instagram.com/xrun.ai', '_blank');
          }
        } else {
          warning('Para validar essa atividade você precisa cadastrar o seu usuário do Instagram no seu perfil');
        }
      }
      if(activity === 'whatsapp') {
        if(user) {
          info('Validando informações, aguarde...');
          const res = await apiFetch(`${import.meta.env.VITE_API}/fidelity/checkWhatsapp`);
          updatedUser = { ...user, whatsappClube: true };
          if(res.success) {
            success(`Iremos validar sua participação no grupo e adicionaremos os pontos em até 48 horas!`);
          } else {
            info('Você já recebeu os pontos por estar no grupo do WhatsApp da XRUN.');
          }
        } 
      }
      setUser(updatedUser)
      localStorage.setItem('xrun_user', JSON.stringify(updatedUser));
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8">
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
              <p className="text-2xl font-bold text-gray-900">{work}</p>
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
              <p className="text-2xl font-bold text-gray-900">{week}</p>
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
              <p className="text-2xl font-bold text-gray-900">{sequence} dias</p>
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
              <p className="text-2xl font-bold text-gray-900">{meta.completed}/{meta.weeklyGoal}</p>
            </div>
            <div className="p-3 bg-purple-100 rounded-full">
              <Star className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Progress to Next Reward */}
        {
          levels.currentLevel !== '' &&
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
              {/* <h2 className="text-2xl font-bold text-gray-900 mb-6 leading-none">{levels.currentLevelPhrase}</h2> */}

              <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-xl p-6 mb-6">
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-green-500 rounded-full">
                    {/* <Dumbbell className="h-6 w-6 text-white" /> */}
                    {levels.currentLevelIcon && <levels.currentLevelIcon className="h-6 w-6 text-white" />}
                  </div>
                  <div>
                    <h3 className="font-semibold text-green-800">{levels.currentLevel}</h3>
                    <p className="text-green-700">{levels.currentLevelDescription}</p>
                  </div>
                </div>
              </div>

              <h2 className="text-2xl font-bold text-gray-900 mb-6 leading-[28px]">{levels.currentLevelPhrase}</h2>
              
              {
                levels.nextRewardThreshold > 0 &&
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-600">Próximo nível em {levels.nextRewardThreshold} pontos</span>
                    <span className="text-orange-600 font-semibold">{totalPoints}/{levels.nextLevelPoints}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-4">
                    <div 
                      className="bg-gradient-to-r from-orange-500 to-orange-600 h-4 rounded-full transition-all duration-300"
                      style={{ width: `${Math.min(levels.progressToNext, 100)}%` }}
                    ></div>
                  </div>
                </div>
              }

              {
                levels.nextRewardThreshold > 0 &&
                <div className="bg-gradient-to-r from-orange-50 to-orange-100 rounded-xl p-6">
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-orange-500 rounded-full">
                      <Star className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-orange-800">Próximo Nível</h3>
                      <p className="text-orange-700">{levels.nextLevel}</p>
                    </div>
                  </div>
                </div>
              }
            </div>

            {/* Achievements */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Conquistas</h2>
              
              {
                achievements.length > 0 &&
                <div className="space-y-4">
                  {achievements.map((achievement: any) => {
                    const IconName = achievement.icon;
                    const Icon = iconsMap[IconName] || Award;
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
                                {achievement.name}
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
                        
                        {!achievement.completed && achievement.progress && (
                          <div className="mt-4">
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div 
                                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                                style={{ width: `${achievement.progress.current / achievement.progress.total * 100}%` }}
                              ></div>
                            </div>
                            <div className="flex justify-between">
                              <p className="text-xs text-gray-500 mt-1">
                                {
                                  achievement.progress.total === 0 ? 
                                  '0% concluído' 
                                  :
                                  `${Math.round(achievement.progress.current / achievement.progress.total * 100)}% concluído`
                                }
                              </p>
                              <p className="text-xs text-gray-500 mt-1">
                                {`${achievement.progress.current}/${achievement.progress.total}`}
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              }

              <div className={`flex items-center justify-between p-3 bg-teal-50 rounded-lg mt-6`}>
                <div className="flex items-center space-x-3">
                  <BellRing className={`h-5 w-5 text-teal-600`} />
                  <span className={`text-sm font-medium text-teal-800`}>Suba de nível para novas conquistas</span>
                </div>
              </div>
              {/* <h2 className="text-2xl font-bold text-gray-900 mt-6">Suba de nível para novas conquistas</h2> */}
            </div>
          </div>
        }

        {/* Recent Activity */}
        <div className="space-y-8">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Atividade Recente</h3>
            
            {
              recents.length > 0 &&
              <div className="space-y-4">
                {recents.map((activity: any) => {
                  const IconName = activity.pointsActions.icon;
                  const Icon = iconsMap[IconName] || Award;
                  return (
                    <div key={activity.id} className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                      <div className={`p-2 rounded-full bg-${activity.pointsActions.color}-100`}>
                        <Icon className={`h-4 w-4 text-${activity.pointsActions.color}-600`} />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-gray-900 text-sm">{activity.pointsActions.name}</p>
                        <p className="text-xs text-gray-500">
                          {new Date(activity.createdAt).toLocaleDateString('pt-BR')}
                        </p>
                      </div>
                      <div className="text-orange-600 font-semibold text-sm">
                        {`${activity.points > 0 ? `+${activity.points}`: activity.points}`}
                      </div>
                    </div>
                  );
                })}
              </div>
            }
          </div>

          {/* How to Earn Points */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Como Ganhar Pontos</h3>
            
            {
              actions.length > 0 &&
              <div className="space-y-4">
                <div className="bg-yellow-50 text-yellow-600 text-yellow-800 bg-sky-50 text-sky-600 text-sky-800 bg-lime-50 text-lime-600 text-lime-800 text-purple-600 text-amber-600 text-amber-800 bg-amber-50 text-fuchsia-600 text-fuchsia-800 text-slate-600 text-slate-800 bg-slate-50 bg-fuchsia-50 hidden"></div>
                {
                  actions.map((action: any, index: number) => {
                    const IconName = action?.icon;
                    const Icon = iconsMap[IconName] || Award;
                    return (
                      <div key={index} className={`flex items-center justify-between p-3 bg-${action.color}-50 rounded-lg`}>
                        <div className="flex items-center space-x-3">
                          <Icon className={`h-5 w-5 text-${action.color}-600`} />
                          <span className={`text-sm font-medium text-${action.color}-800`}>{action.name}</span>
                        </div>
                        <span className={`text-${action.color}-600 font-semibold`}>{action.points === 0 ? '10-1000' : action.points} pts</span>
                      </div>
                    )
                  })
                }
              </div>
            }
          </div>
        </div>
      </div>

      {/* Social Activities */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Atividades Sociais</h2>
        <p className="text-gray-600 mb-6">Complete essas atividades e ganhe pontos extras!</p>
        
        <div className="grid md:grid-cols-4 gap-6">
          <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-6 text-center">
            <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Trophy className="h-6 w-6 text-white" />
            </div>
            <h3 className="font-semibold text-orange-800 mb-2">Grupo Strava</h3>
            <p className="text-sm text-orange-700 mb-4">Entre no nosso grupo oficial</p>
            <div className="text-2xl font-bold text-orange-600 mb-4">+40 pts</div>
            {
              !user?.stravaClube &&
              <button 
                // onClick={() => handleSocialValidation('strava')}
                className="w-full bg-orange-500 text-white py-2 px-4 rounded-lg hover:bg-orange-600 transition-colors"
              >
                Em Breve
              </button>
            }
          </div>
          
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-6 text-center">
            <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Camera className="h-6 w-6 text-white" />
            </div>
            <h3 className="font-semibold text-purple-800 mb-2">Instagram</h3>
            <p className="text-sm text-purple-700 mb-4">Siga nosso perfil oficial</p>
            <div className="text-2xl font-bold text-purple-600 mb-4">+40 pts</div>
            {
              !user?.instagramClube && 
              <button 
                // onClick={() => handleSocialValidation('instagram')}
                className="w-full bg-purple-500 text-white py-2 px-4 rounded-lg hover:bg-purple-600 transition-colors"
              >
                Em Breve
              </button>
            }
          </div>
          
          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6 text-center">
            <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <MessageCircleMore className="h-6 w-6 text-white" />
            </div>
            <h3 className="font-semibold text-green-800 mb-2">WhatsApp</h3>
            <p className="text-sm text-green-700 mb-4">Entre no grupo do oficial</p>
            <div className="text-2xl font-bold text-green-600 mb-4">+40 pts</div>
            {
              !user?.whatsappClube &&
              <button 
                // onClick={() => handleSocialValidation('whatsapp')}
                className="w-full bg-green-500 text-white py-2 px-4 rounded-lg hover:bg-green-600 transition-colors"
              >
                Em Breve
              </button>
            }
          </div>
          
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 text-center">
            <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <ImageUp className="h-6 w-6 text-white" />
            </div>
            <h3 className="font-semibold text-blue-800 mb-2">Story</h3>
            <p className="text-sm text-blue-700 mb-4">Poste um story nos marcando</p>
            <div className="text-2xl font-bold text-blue-600 mb-4">+30 pts</div>
            <button 
              // onClick={() => handleSocialValidation('postar um story nos marcando', 10)}
              className="w-full bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 transition-colors"
            >
              Em Breve
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Fidelity;