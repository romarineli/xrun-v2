import React, { useEffect, useState } from 'react';
import { Trophy, Medal, Award, Filter, Users, Calendar, TrendingUp } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { apiFetch } from '../lib/api';

interface Athlete {
  id: string;
  name: string;
  photo: string;
  volume: number;
  gender: 'Homem' | 'Mulher';
  age: number;
  city: string;
}

const Ranking: React.FC = () => {
    const { user } = useApp();
    const [selectedPeriod, setSelectedPeriod] = useState<'geral' | 'anual' | 'mensal'>('geral');
    const [selectedGender, setSelectedGender] = useState<'all' | 'Homem' | 'Mulher'>('all');
    const [selectedAgeGroup, setSelectedAgeGroup] = useState<string>('all');
    const [athletesAll, setAthletesAll] = useState<any>([]);
    const [volumeMensal, setVolumeMensal] = useState(0);

    const periods = [
        { id: 'geral', name: 'Geral', icon: Trophy },
        { id: 'year', name: 'Anual', icon: Calendar },
        { id: 'month', name: 'Mensal', icon: TrendingUp }
    ];

    const ageGroups = [
        { id: 'all', name: 'Todas as idades' },
        { id: '19-', name: '19 anos ou menos' },
        { id: '20-29', name: '20 a 29 anos' },
        { id: '30-39', name: '30 a 39 anos' },
        { id: '40-49', name: '40 a 49 anos' },
        { id: '50-59', name: '50 a 59 anos' },
        { id: '60+', name: '60 anos ou mais' }
    ];

    const getAgeGroup = (age: number): string => {
        if (age <= 19) return '19-';
        if (age <= 29) return '20-29';
        if (age <= 39) return '30-39';
        if (age <= 49) return '40-49';
        if (age <= 59) return '50-59';
        return '60+';
    };

    const filteredAthletes = (athletesAll[selectedPeriod] || []).filter((athlete: any) => {
        const genderMatch = selectedGender === 'all' || athlete.gender === selectedGender;
        const ageMatch = selectedAgeGroup === 'all' || getAgeGroup(athlete.age) === selectedAgeGroup;
        return genderMatch && ageMatch;
    });

    const getRankingIcon = (position: number) => {
        if (position === 1) return <Trophy className="h-6 w-6 text-yellow-500" />;
        if (position === 2) return <Medal className="h-6 w-6 text-gray-400" />;
        if (position === 3) return <Award className="h-6 w-6 text-orange-600" />;
        return <span className="text-lg font-bold text-gray-600">#{position}</span>;
    };

    const getRankingBg = (position: number, athlete: string) => {
        if (position === 1) return 'bg-gradient-to-r from-yellow-50 to-yellow-100 border-yellow-200';
        if (position === 2) return 'bg-gradient-to-r from-gray-50 to-gray-100 border-gray-200';
        if (position === 3) return 'bg-gradient-to-r from-orange-50 to-orange-100 border-orange-200';
        if (user && athlete === user.id) return 'bg-gradient-to-r from-sky-50 to-sky-100 border-sky-200';
        return 'bg-white border-gray-100';
    };

    useEffect(() => {
        handleRanking();
    }, [])

    const handleRanking = async () => {
        const res = await apiFetch(`${import.meta.env.VITE_API}/ranking`);
        setAthletesAll(res.data);
        // const volume = (res.data.month || []).filter((athlete: any) => {
        //     const genderMatch = selectedGender === 'all' || athlete.gender === selectedGender;
        //     const ageMatch = selectedAgeGroup === 'all' || getAgeGroup(athlete.age) === selectedAgeGroup;
        //     return genderMatch && ageMatch;
        // });
        const volume = res.data.month.length > 0 ? Math.round(res.data.month.reduce((sum: any, a: any) => sum + a.volume, 0) / res.data.month.length) : 0
                
        setVolumeMensal(volume)
    }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-purple-700 rounded-2xl p-8 text-white">
        <div className="text-center">
          <Trophy className="h-16 w-16 mx-auto mb-4" />
          <h1 className="text-4xl font-bold mb-4">Ranking XRUN</h1>
          <p className="text-xl text-purple-100">Veja os atletas que mais se destacam na plataforma</p>
        </div>
      </div>

      {/* Period Selection */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Período</h2>
        <div className="flex flex-wrap gap-3">
          {periods.map((period) => {
            const Icon = period.icon;
            return (
              <button
                key={period.id}
                onClick={() => setSelectedPeriod(period.id as any)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
                  selectedPeriod === period.id
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span className="font-medium">{period.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center space-x-4 mb-4">
          <Filter className="h-5 w-5 text-gray-600" />
          <h2 className="text-xl font-bold text-gray-900">Filtros</h2>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">Sexo</label>
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'all', name: 'Todos' },
                { id: 'Homem', name: 'Homem' },
                { id: 'Mulher', name: 'Mulher' }
              ].map((gender) => (
                <button
                  key={gender.id}
                  onClick={() => setSelectedGender(gender.id as any)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    selectedGender === gender.id
                      ? 'bg-purple-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {gender.name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">Categoria de Idade</label>
            <select
              value={selectedAgeGroup}
              onChange={(e) => setSelectedAgeGroup(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            >
              {ageGroups.map((group) => (
                <option key={group.id} value={group.id}>
                  {group.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Total de Atletas</p>
              {
                filteredAthletes.length > 0 &&
                <p className="text-2xl font-bold text-gray-900">{filteredAthletes.length}</p>
              }
            </div>
            <div className="p-3 bg-purple-100 rounded-full">
              <Users className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Volume Médio</p>
              <p className="text-2xl font-bold text-gray-900">
                {filteredAthletes.length > 0 
                  ? Math.round(filteredAthletes.reduce((sum: any, a: any) => sum + a.volume, 0) / filteredAthletes.length)
                  : 0
                }km
              </p>
            </div>
            <div className="p-3 bg-blue-100 rounded-full">
              <TrendingUp className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Líder Atual</p>
              <p className="text-2xl font-bold text-gray-900">
                {filteredAthletes.length > 0 ? `${filteredAthletes[0].volume}km` : '0km'}
              </p>
            </div>
            <div className="p-3 bg-yellow-100 rounded-full">
              <Trophy className="h-6 w-6 text-yellow-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Ranking List */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
        <div className="p-6 border-b border-gray-100">
          <h3 className="text-xl font-semibold text-gray-900">
            Ranking {periods.find(p => p.id === selectedPeriod)?.name}
          </h3>
          <p className="text-gray-500 mt-1">
            {filteredAthletes.length} atletas encontrados
          </p>
        </div>
        
        <div className="divide-y divide-gray-100">
          {filteredAthletes.map((athlete: any, index: number) => {
            const position = index + 1;
            return (
              <div
                key={athlete.id}
                className={`p-6 transition-all hover:bg-gray-50 ${getRankingBg(position, athlete.id)} border-l-4`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center justify-center w-12 h-12">
                      {getRankingIcon(position)}
                    </div>
                    
                    {
                        athlete.photo ?
                        <img
                          src={athlete.photo}
                          alt={athlete.name}
                          className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm"
                        />
                        :
                        <div className="p-3 bg-gray-100 rounded-full">
                            <Users className="h-6 w-6 text-gray-600" />
                        </div>
                    }
                    
                    <div>
                      <h4 className="font-semibold text-gray-900 text-lg">{athlete.name}</h4>
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <span>{athlete.age} anos</span>
                        <span>•</span>
                        <span>{athlete.gender}</span>
                        <span>•</span>
                        <span>{athlete.city}</span>
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-2xl font-bold text-purple-600">
                      {athlete.volume}km
                    </div>
                    <div className="text-sm text-gray-500">volume total</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filteredAthletes.length === 0 && (
          <div className="p-12 text-center">
            <Users className="h-16 w-16 mx-auto text-gray-300 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Nenhum atleta encontrado</h3>
            <p className="text-gray-500">
              Tente ajustar os filtros para ver mais resultados
            </p>
          </div>
        )}
      </div>

      {/* Achievement Section */}
      <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl p-8">
        <div className="text-center">
          <Trophy className="h-12 w-12 mx-auto text-blue-600 mb-4" />
          <h2 className="text-2xl font-bold text-blue-900 mb-4">Quer aparecer no ranking?</h2>
          <p className="text-blue-700 mb-6">
            Complete seus treinos regularmente e faça a integração com o Strava para subir no ranking!
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto">
            <div className="bg-white rounded-lg p-4">
              <div className="text-2xl font-bold text-blue-600">100+</div>
              <div className="text-sm text-gray-600">atletas ativos</div>
            </div>
            <div className="bg-white rounded-lg p-4">
              <div className="text-2xl font-bold text-green-600">
                {volumeMensal}km+
            </div>
              <div className="text-sm text-gray-600">volume médio mensal</div>
            </div>
            <div className="bg-white rounded-lg p-4">
              <div className="text-2xl font-bold text-orange-600">12</div>
              <div className="text-sm text-gray-600">cidades representadas</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Ranking;