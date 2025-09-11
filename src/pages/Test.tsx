import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Timer, Target, Info, ArrowRight } from 'lucide-react';
import { apiFetch } from '../lib/api';

const Test: React.FC = () => {
  const navigate = useNavigate();
  const [distance, setDistance] = useState('');
  const [effort, setEffort] = useState('');
  const [showInstructions, setShowInstructions] = useState(true);
  const [loading, setLoading] = useState(false);

  const effortLevels = [
    { num: "1", text: 'Extremamente leve' },
    { num: "2", text: 'Muito leve' },
    { num: "3", text: 'Leve' },
    { num: "4", text: 'Um pouco leve' },
    { num: "5", text: 'Moderado' },
    { num: "6", text: 'Um pouco difícil' },
    { num: "7", text: 'Difícil' },
    { num: "8", text: 'Muito difícil' },
    { num: "9", text: 'Extremamente difícil' },
    { num: "10", text: 'Máximo' },
  ];

  useEffect(() => {
      async function fetchTest() {
          const response = await apiFetch(`${import.meta.env.VITE_API}/clients/test`)
          if(response.hasRecentTest) {
              navigate('/dashboard');
          }
      }

      fetchTest();
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (distance && effort) {
      setLoading(true);
      const response = await apiFetch(`${import.meta.env.VITE_API}/clients/test`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({distance: distance, perception: effort}),
      })
      if(response.success) {
          const response2 = await apiFetch(`${import.meta.env.VITE_API}/clients/plan`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
          })
          if(response2.success) {
            localStorage.setItem('xrun_test12', JSON.stringify({
              distance: parseInt(distance),
              effort,
              date: new Date().toISOString()
            }));
            navigate('/dashboard');
          }
      } else {
        setLoading(false);
      }
      // Save test results
      
      // Navigate to dashboard
    }
  };

  if (showInstructions) {
    return (
      <div className="max-w-5xl mx-auto space-y-8 p-8">
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 text-white mb-8">
          <div className="text-center">
            <Timer className="h-16 w-16 mx-auto mb-4" />
            <h1 className="text-4xl font-bold mb-4">Teste de 12 Minutos</h1>
            <p className="text-xl text-blue-100">Avalie seu condicionamento físico atual</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Como funciona o teste?</h2>
              
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-blue-600 font-bold text-sm">1</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Prepare-se</h3>
                    <p className="text-gray-600">Faça um aquecimento leve por 5-10 minutos</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-blue-600 font-bold text-sm">2</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Execute o teste</h3>
                    <p className="text-gray-600">Corra ou caminhe por exatos 12 minutos no seu melhor ritmo</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-blue-600 font-bold text-sm">3</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Meça a distância</h3>
                    <p className="text-gray-600">Anote em metros a distância total percorrida</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-blue-600 font-bold text-sm">4</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Avalie o esforço</h3>
                    <p className="text-gray-600">Indique como se sentiu durante o teste</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Dicas importantes</h2>
              
              <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mb-6">
                <div className="flex">
                  <Info className="h-5 w-5 text-orange-600 mt-1" />
                  <div className="ml-3">
                    <h3 className="text-sm font-medium text-orange-800">Atenção</h3>
                    <div className="mt-1 text-sm text-orange-700">
                      <ul className="list-disc list-inside space-y-1">
                        <li>Mantenha um ritmo constante durante todo o teste</li>
                        <li>Não pare durante os 12 minutos</li>
                        <li>Se necessário, você pode caminhar</li>
                        <li>Pare imediatamente se sentir dor ou desconforto</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex">
                  <Target className="h-5 w-5 text-green-600 mt-1" />
                  <div className="ml-3">
                    <h3 className="text-sm font-medium text-green-800">Objetivo</h3>
                    <p className="mt-1 text-sm text-green-700">
                      Com base no resultado, criaremos treinos personalizados para melhorar seu condicionamento físico e alcançar seus objetivos.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mt-8">
            <button
              onClick={() => setShowInstructions(false)}
              className="inline-flex items-center px-8 py-4 bg-blue-600 text-white text-lg font-semibold rounded-lg hover:bg-blue-700 transition-colors"
            >
              Já fiz o teste, inserir resultados
              <ArrowRight className="ml-2 h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-8 p-8">
      <div className="bg-white rounded-2xl shadow-xl p-8">
        <div className="text-center mb-8">
          <Timer className="h-12 w-12 mx-auto text-blue-600 mb-4" />
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Resultado do Teste</h1>
          <p className="text-gray-600">Insira os dados do seu teste de 12 minutos</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="distance" className="block text-sm font-medium text-gray-700 mb-2">
              Digite em METROS a distância percorrida nos <strong>12 minutos</strong>:
            </label>
            <input
              id="distance"
              type="number"
              value={distance}
              onChange={(e) => setDistance(e.target.value)}
              required
              min="0"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
              placeholder="Ex: 1500"
            />
            <p className="text-sm text-gray-500 mt-1">Exemplo: se percorreu 1,5km, digite 1500</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-4">
              Escolha a PERCEPÇÃO DE ESFORÇO:
            </label>
            <div className="grid grid-cols-1 gap-2">
              {effortLevels.map((level, index) => (
                <label
                  key={index}
                  className={`flex items-center p-4 border rounded-lg cursor-pointer transition-colors ${
                    effort === level.num
                      ? 'bg-blue-50 border-blue-300 text-blue-700'
                      : 'bg-white border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  <input
                    type="radio"
                    name="effort"
                    value={level.num}
                    checked={effort === level.num}
                    onChange={(e) => setEffort(e.target.value)}
                    className="sr-only"
                  />
                  <div className={`w-4 h-4 rounded-full border-2 mr-3 flex items-center justify-center ${
                    effort === level.num
                      ? 'border-blue-600'
                      : 'border-gray-300'
                  }`}>
                    {effort === level.num && (
                      <div className="w-2 h-2 rounded-full bg-blue-600"></div>
                    )}
                  </div>
                  <span className={`font-medium ${
                    effort === level.num ? 'text-blue-700' : 'text-gray-700'
                  }`}>
                    {level.text}
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div className="flex space-x-4 pt-6">
            <button
              type="button"
              disabled={loading}
              onClick={() => setShowInstructions(true)}
              className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Voltar às instruções
            </button>
            <button
              type="submit"
              disabled={!distance || !effort || loading}
              className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? 'Salvando...' : 'Salvar Teste'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Test;