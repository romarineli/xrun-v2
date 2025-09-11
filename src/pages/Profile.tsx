import React, { useEffect, useState } from 'react';
import { Camera, Link as LinkIcon, Save, User, Mail, Phone, Target, Calendar, MapPinHouse, Building2, Instagram } from 'lucide-react';
import { useToast } from "../hooks/useToast";

import { useApp } from '../contexts/AppContext';
import { apiFetch } from '../lib/api';

const Profile: React.FC = () => {
  const { user, setUser } = useApp();
  const { success, error, info, warning } = useToast();
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    instagramProfile: user?.instagramProfile || '',
    targetDistance: user?.targetDistance || '5Km',
    availableDays: user?.availableDays || [],
    password: '',
    newPassword: '',
    confirmPassword: '',
    city: user?.city || '',
    state: user?.state || '',
  });
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState<string[]>([]);
  const [allCities, setAllCities] = useState<string[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [showPasswordFields, setShowPasswordFields] = useState(false);
  const [loading, setLoading] = useState(false);

  const days = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'];
  const distances = ['5Km', '10Km', '21Km', '42Km'];

  const handleInputChange = (e: any) => {
    const { name, value } = e.target;
    if(name === 'state') {
      const filteredCities = allCities.filter((city: any) => city.stateId === parseInt(value));
      setCities(filteredCities);
    }
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleDayToggle = (day: string) => {
    setFormData(prev => ({
      ...prev,
      availableDays: prev.availableDays.includes(day)
        ? prev.availableDays.filter(d => d !== day)
        : [...prev.availableDays, day]
    }));
  };

  useEffect(() => {
    const fetchCityState = async () => {
      try {
        const res = await apiFetch(`${import.meta.env.VITE_API}/clients/cityState`);
        setStates(res.states);
        setAllCities(res.cities);
        if(user && user?.city && user?.state) {
          setCities(res.cities.filter((city: any) => city.stateId === user?.state));
        }
      } catch (err) {
        console.error('Erro ao buscar cidade e estado:', err);
      }
    };

    fetchCityState();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true)
    if (user) {

      if (formData.newPassword !== formData.confirmPassword) {
        error('As senhas não coincidem');
        setLoading(false)
        return;
      }

      const updatedUser = {
        ...user,
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        instagramProfile: formData.instagramProfile,
        targetDistance: formData.targetDistance as any,
        availableDays: formData.availableDays,
        password: formData.password,
        newPassword: formData.newPassword,
        state: formData.state,
        city: formData.city,
      };

      const update = await apiFetch(`${import.meta.env.VITE_API}/clients/${user.id}`, {
          method: 'PUT',
          headers: {
              'Content-Type': 'application/json',
          },
          body: JSON.stringify({ updatedUser }),
      })
      if(!update.success) {
        setLoading(false)
        error(update.error);
        return;
      }

      setUser(updatedUser);
      localStorage.setItem('xrun_user', JSON.stringify(updatedUser));
      setFormData(prev => ({ ...prev, password: '', newPassword: '', confirmPassword: '' }));
      setIsEditing(false);
      setShowPasswordFields(false);
      setLoading(false)
      success('Perfil atualizado com sucesso!');
    }
  };

  const connectStrava = async () => {
    if (user) {
      const updatedUser = { ...user, stravaConnected: true };
      setUser(updatedUser);
      localStorage.setItem('xrun_user', JSON.stringify(updatedUser));
      const res = await apiFetch(`${import.meta.env.VITE_API}/strava/authorize`);
      window.location.href = res.url
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 text-white">
        <h1 className="text-3xl font-bold mb-2">Meu Perfil</h1>
        <p className="text-blue-100">Gerencie suas informações pessoais e preferências</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Profile Photo & Stats */}
        <div className="space-y-6">
          {/* Profile Photo */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <div className="text-center">
              <div className="relative inline-block mb-4">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                  {user?.name?.charAt(0) || 'U'}
                </div>
                {/* <button className="absolute -bottom-2 -right-2 p-2 bg-white border border-gray-200 rounded-full shadow-sm hover:shadow-md transition-shadow">
                  <Camera className="h-4 w-4 text-gray-600" />
                </button> */}
              </div>
              <h3 className="font-semibold text-gray-900 text-lg">{user?.name}</h3>
              <p className="text-gray-500">{user?.email}</p>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Estatísticas</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">XRun Points</span>
                <span className="font-semibold text-orange-600">{user?.xrunPoints || 0}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Meta</span>
                <span className="font-semibold text-blue-600">{user?.targetDistance}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Strava</span>
                <span className={`text-sm px-2 py-1 rounded-full ${
                  user?.stravaConnected 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-gray-100 text-gray-800'
                }`}>
                  {user?.stravaConnected ? 'Conectado' : 'Desconectado'}
                </span>
              </div>
            </div>
          </div>

          {/* Strava Connection */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
              <LinkIcon className="h-5 w-5 mr-2" />
              Conectar Strava
            </h3>
            {user?.stravaConnected ? (
              <div className="text-center">
                <div className="text-green-600 mb-2">✓ Conectado com sucesso!</div>
                <p className="text-sm text-gray-500">Seus treinos são sincronizados automaticamente</p>
              </div>
            ) : (
              <div className="text-center">
                <p className="text-sm text-gray-500 mb-4">
                  Conecte sua conta Strava para sincronizar seus treinos automaticamente
                </p>
                <button
                  onClick={connectStrava}
                  className="w-full px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
                >
                  Conectar Strava
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Profile Form */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-gray-900">Informações Pessoais</h3>
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
              >
                {isEditing ? 'Cancelar' : 'Editar'}
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    <User className="inline h-4 w-4 mr-1" />
                    Nome
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleInputChange}
                    disabled={!isEditing}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    <Mail className="inline h-4 w-4 mr-1" />
                    E-mail
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    disabled={!isEditing}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    <Phone className="inline h-4 w-4 mr-1" />
                    Telefone
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleInputChange}
                    disabled={!isEditing}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50"
                  />
                </div>

                <div>
                  <label htmlFor="instagram" className="block text-sm font-medium text-gray-700 mb-2">
                    <Instagram className="inline h-4 w-4 mr-1" />
                    Instagram
                  </label>
                  <input
                    id="instagram"
                    name="instagramProfile"
                    type="text"
                    value={formData.instagramProfile || ''}
                    onChange={handleInputChange}
                    disabled={!isEditing}
                    placeholder="@seuusuario"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50"
                  />
                </div>
                {
                  states.length > 0 &&
                  <div>
                    <label htmlFor="state" className="block text-sm font-medium text-gray-700 mb-2">
                      <MapPinHouse className="inline h-4 w-4 mr-1" />
                      Estado
                    </label>
                    <select
                      id="state"
                      name="state"
                      value={formData.state}
                      onChange={handleInputChange}
                      disabled={!isEditing}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50"
                    >
                      <option value=""></option>
                      {states.map((state: any, index: number) => (
                        <option key={index} value={state.id}>{state.name}</option>
                      ))}
                    </select>
                  </div>
                }
                <div>
                  <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-2">
                    <Building2 className="inline h-4 w-4 mr-1" />
                    Cidade
                  </label>
                  <select
                    id="city"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    disabled={!isEditing}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50"
                  >
                    {cities.map((city: any, index: number) => (
                      <option key={index} value={city.id}>{city.name}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label htmlFor="targetDistance" className="block text-sm font-medium text-gray-700 mb-2">
                    <Target className="inline h-4 w-4 mr-1" />
                    Meta de Distância
                  </label>
                  <select
                    id="targetDistance"
                    name="targetDistance"
                    value={formData.targetDistance}
                    onChange={handleInputChange}
                    disabled={!isEditing}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50"
                  >
                    {distances.map(distance => (
                      <option key={distance} value={distance}>{distance}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-4">
                  <Calendar className="inline h-4 w-4 mr-1" />
                  Dias Disponíveis para Treinar
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2">
                  {days.map(day => (
                    <button
                      key={day}
                      type="button"
                      onClick={() => isEditing && handleDayToggle(day)}
                      disabled={!isEditing}
                      className={`p-2 text-xs sm:text-sm rounded-lg border transition-colors ${
                        formData.availableDays.includes(day)
                          ? 'bg-blue-600 text-white border-blue-600'
                          : 'bg-white text-gray-700 border-gray-300 hover:border-blue-300'
                      } disabled:opacity-50`}
                    >
                      {day.substring(0, 3)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Password Section */}
              {isEditing && (
                <div className="border-t border-gray-200 pt-6">
                  <button
                    type="button"
                    onClick={() => setShowPasswordFields(!showPasswordFields)}
                    className="text-blue-600 hover:text-blue-700 font-medium mb-4"
                  >
                    {showPasswordFields ? 'Cancelar alteração de senha' : 'Alterar senha'}
                  </button>

                  {showPasswordFields && (
                    <div className="space-y-4">
                      <div>
                        <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                          Senha Atual
                        </label>
                        <input
                          id="password"
                          name="password"
                          type="password"
                          value={formData.password}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="newPassword" className="block text-sm font-medium text-gray-700 mb-2">
                            Nova Senha
                          </label>
                          <input
                            id="newPassword"
                            name="newPassword"
                            type="password"
                            value={formData.newPassword}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </div>

                        <div>
                          <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-2">
                            Confirmar Nova Senha
                          </label>
                          <input
                            id="confirmPassword"
                            name="confirmPassword"
                            type="password"
                            value={formData.confirmPassword}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {isEditing && (
                <div className="flex space-x-4 pt-4">
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <Save className="h-4 w-4 mr-2" />
                    Salvar Alterações
                  </button>
                </div>
              )}

              {/* {erro && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-3 flex items-center">
                  <CircleX className="h-4 w-4 mr-2 text-red-600" />
                  <p className="text-red-600 text-sm">{erro}</p>
                </div>
              )} */}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;