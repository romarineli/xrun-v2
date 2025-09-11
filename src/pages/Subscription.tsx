import React, { useCallback, useEffect, useState } from 'react';
import { CreditCard, Calendar, Check, X, QrCode, Shield, Star } from 'lucide-react';
import { useToast } from "../hooks/useToast";
import { useApp } from '../contexts/AppContext';
import { apiFetch } from '../lib/api';

const Subscription: React.FC = () => {
  const { user, subscription, setSubscription } = useApp();
  const { success, error, info, warning } = useToast();
  const [showPlans, setShowPlans] = useState(!subscription?.active);
  const [selectedPlan, setSelectedPlan] = useState<'mensal' | 'trimestral' | 'anual'>('mensal');
  const [paymentMethod, setPaymentMethod] = useState<'pix' | 'cartão'>('pix');
  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const [cardData, setCardData] = useState({
    number: '',
    name: '',
    month: '',
    year: '',
    cvv: '',
    cep: '',
    address: '',
    cpf: ''
  });
  const [loading, setLoading] = useState(false);
  const [qrCode, SetQRCode] = useState('');
  const [pixData, setPixData] = useState(false);
  const [paymentHistory, setPaymentHistory] = useState([]);
  const [messageCancel, setMessageCancel] = useState('')

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      return parts.join(' ');
    } else {
      return v;
    }
  };

  const formatCEP = (value: string) => {
    const v = value.replace(/\D/g, '');
    return v.replace(/(\d{5})(\d{3})/, '$1-$2');
  };

  const formatCPF = (value: string) => {
    const v = value.replace(/\D/g, '');
    return v.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
  };

  const handleCardInputChange = (field: string, value: string) => {
    let formattedValue = value;
    
    if (field === 'number') {
      formattedValue = formatCardNumber(value);
    } else if (field === 'cep') {
      formattedValue = formatCEP(value);
    } else if (field === 'cpf') {
      formattedValue = formatCPF(value);
    }
    
    setCardData(prev => ({ ...prev, [field]: formattedValue }));
  };

  const plans = {
    mensal: { name: 'Mensal', price: 33.33, period: 'mês' },
    trimestral: { name: 'Trimestral', price: 89.99, period: '3 meses' },
    anual: { name: 'Anual', price: 299.97, period: 'ano' }
  };

  const fetchPlans = useCallback(async () => {
      setMessageCancel('')
      setLoading(true);
      const res = await apiFetch(`${import.meta.env.VITE_API}/payment`);
      if(res.sign) {
        const newSubscription = {
          id: res.sign.idSign,
          plan: res.sign.plan,
          value: res.sign.value,
          paymentDate: res.sign.createdAt,
          paymentMethod: res.sign.type === 'CREDIT_CARD' ? 'cartão' : 'pix',
          cardLastFour: res.card,
          cardBrand: res.brand,
          active: res.sign.status
        };
        setSubscription(newSubscription);
        setShowPlans(false);
      }
      if(res.data) {
        setPaymentHistory(res.data)
      }
      // setPlans(res?.data || []);
      // setNext(res?.next || []);
      setLoading(false);
  }, []);

  useEffect(() => {
      fetchPlans();
  }, [fetchPlans]);

  const handleSubscribe = async () => {
    if (paymentMethod === 'pix') {
      setLoading(true);
      const stored = localStorage.getItem('xrun_user');
      const user = stored ? JSON.parse(stored) : null;
      const client = await apiFetch(`${import.meta.env.VITE_API}/clients/${user.id}`, {
          method: 'GET',
          headers: {
              'Content-Type': 'application/json',
          },
      })
      if(client.cpf) {
          processPixPayment({ plano: selectedPlan, cpf: client.cpf, cep: client.cep, number: client.number });
      } else {
          setPixData(true);
          setLoading(false);
          setShowPaymentForm(true);
      }
    } else {
      setShowPaymentForm(true);
    }
  };

  const handleCardPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
        setLoading(true);
        const payload = {
            plano: selectedPlan,
            cardNumber: cardData.number,
            cardName: cardData.name,
            cardExpiry: `${cardData.month}/${cardData.year.slice(-2)}`,
            cardCVC: cardData.cvv,
            cpf: cardData.cpf,
            cep: cardData.cep,
            number: cardData.address,
        };
        const retorno = await apiFetch(`${import.meta.env.VITE_API}/payment`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ payload }),
        })

        if (!retorno.success) {
            error('Algo deu erro no seu pagamento, tente novamente, caso o problema persista entre em contato conosco')
            throw new Error('Falha no pagamento')
        } else {
          const newSubscription = {
            id: retorno.data.id,
            plan: selectedPlan,
            value: retorno.data.value,
            paymentDate: retorno.data.dateCreated,
            paymentMethod: 'cartão' as const,
            cardLastFour: retorno.data.creditCard.creditCardNumber,
            cardBrand: retorno.data.creditCard.creditCardBrand,
            active: retorno.data.status === 'ACTIVE' ? true : false
          };
          setSubscription(newSubscription);
          setShowPlans(false);
          setShowPaymentForm(false);
          success('Pagamento realizado com sucesso! Sua assinatura está ativa.');
        }

        // onPay(true)
            setLoading(false);
        // } else {
        //     setErrorPay('Todos os campos devem ser preenchidos')
        // }
        
    } catch (erro: any) {
        const e = JSON.parse(erro?.message);
        error(e?.message || 'Algo deu errado no seu pagamento, tente novamente.');
        setTimeout(() => {
          info('Verifique os dados do cartão e tente novamente, caso o problema persista entre em contato conosco');
        }, 2000);
        setLoading(false);
        // console.error('Erro ao pagar:', error);
    }
  };

  const handlePixPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const payload = {
      plano: selectedPlan,
      cpf: cardData.cpf,
      cep: cardData.cep,
      number: cardData.address,
    };
    const retorno = await apiFetch(`${import.meta.env.VITE_API}/payment/pix`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ payload }),
    })

    if (!retorno.success) {
        error('Algo deu erro no seu pagamento, tente novamente, caso o problema persista entre em contato conosco')
        throw new Error('Falha no pagamento')
    }
    setPixData(false);
    SetQRCode(retorno.data.qrcode)
    setLoading(false);
    setShowPaymentForm(true);
  };

  const processPixPayment = async (payload: { plano: string; cpf: string; cep: string; number: string }) => {
    const retorno = await apiFetch(`${import.meta.env.VITE_API}/payment/pix`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ payload }),
    })

    if (!retorno.success) {
        error('Algo deu erro no seu pagamento, tente novamente, caso o problema persista entre em contato conosco')
        throw new Error('Falha no pagamento')
    }
    setPixData(false);
    SetQRCode(retorno.data.qrcode)
    setLoading(false);
    setShowPaymentForm(true);
  };

  const cancelSubscription = async () => {
    setLoading(true)
    const res = await apiFetch(`${import.meta.env.VITE_API}/payment/cancel`);
    if(res.success) {
        success('Assinatura cancelada com sucesso')
    }
    else
        error('Algo deu errado, tente novamente, caso o problema persista entre em contato conosco')
    setLoading(false)
    if (subscription) {
      setSubscription({ ...subscription, active: false });
      setShowPlans(true);
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 text-white">
        <div className="text-center">
          <Shield className="h-16 w-16 mx-auto mb-4" />
          <h1 className="text-4xl font-bold mb-4">Assinatura XRUN</h1>
          <p className="text-xl text-blue-100">Acesso completo aos treinos personalizados</p>
        </div>
      </div>

      {/* Current Subscription */}
      {subscription?.active && (
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Assinatura Ativa</h2>
            <div className="flex items-center space-x-2 text-green-600">
              <Check className="h-5 w-5" />
              <span className="font-medium">Ativo</span>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex justify-between items-center py-3 border-b border-gray-100">
                <span className="text-gray-600">Plano</span>
                <span className="font-semibold text-gray-900 capitalize">{subscription.plan}</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-gray-100">
                <span className="text-gray-600">Valor</span>
                <span className="font-semibold text-gray-900">
                  {subscription.value.toLocaleString('pt-BR', {
                      style: 'currency',
                      currency: 'BRL',
                  })}
                </span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-gray-100">
                <span className="text-gray-600">Data de Pagamento</span>
                <span className="font-semibold text-gray-900">
                  {new Date(subscription.paymentDate).toLocaleDateString('pt-BR')}
                </span>
              </div>
              <div className="flex justify-between items-center py-3">
                <span className="text-gray-600">Forma de Pagamento</span>
                <div className="flex items-center space-x-2">
                  {subscription.paymentMethod === 'cartão' ? (
                    <>
                      <CreditCard className="h-4 w-4 text-gray-600" />
                      <span className="font-semibold text-gray-900">
                        {subscription.cardBrand} •••• {subscription.cardLastFour}
                      </span>
                    </>
                  ) : (
                    <>
                      <QrCode className="h-4 w-4 text-gray-600" />
                      <span className="font-semibold text-gray-900">PIX</span>
                    </>
                  )}
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6">
              <h3 className="font-semibold text-green-800 mb-4">Benefícios Inclusos</h3>
              <ul className="space-y-2 text-green-700">
                <li className="flex items-center">
                  <Check className="h-4 w-4 mr-2" />
                  Treinos personalizados
                </li>
                <li className="flex items-center">
                  <Check className="h-4 w-4 mr-2" />
                  Conteúdos educacionais
                </li>
                <li className="flex items-center">
                  <Check className="h-4 w-4 mr-2" />
                  Sistema de fidelidade
                </li>
                <li className="flex items-center">
                  <Check className="h-4 w-4 mr-2" />
                  Integração com Strava
                </li>
                <li className="flex items-center">
                  <Check className="h-4 w-4 mr-2" />
                  Grupo exclusivo no WhatsApp
                </li>
              </ul>
            </div>
          </div>

          <div className="flex justify-between items-center mt-8 pt-6 border-t border-gray-200">
            <button
              onClick={() => setShowPlans(true)}
              disabled={loading}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Alterar Plano
            </button>
            <button
              onClick={cancelSubscription}
              disabled={loading}
              className="px-6 py-3 text-red-600 border border-red-300 rounded-lg hover:bg-red-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Cancelar Assinatura
            </button>
          </div>
        </div>
      )}

      {/* Payment History */}
      {paymentHistory.length > 0 && (
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Histórico de Pagamentos</h2>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Data</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Valor</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Plano</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Pagamento</th>
                </tr>
              </thead>
              <tbody>
                {paymentHistory.map((payment: any) => {
                  return (
                    <tr key={payment.idPayment} className="border-b border-gray-100">
                      <td className="py-3 px-4">
                        {new Date(payment.createdAt).toLocaleDateString('pt-BR')}
                      </td>
                      <td className="py-3 px-4 font-semibold text-green-600">
                        {payment.original_value.toLocaleString('pt-BR', {
                          style: 'currency',
                          currency: 'BRL',
                        })}
                      </td>
                      <td className="py-3 px-4 capitalize">
                        {payment.plan}
                      </td>
                      <td className="py-3 px-4">
                        {payment.idCreditCard ? (
                          <span>{payment.clientsCreditCard.creditCardBrand} •••• {payment.clientsCreditCard.creditCardNumber}</span>
                        ) : (
                          <span>PIX</span>
                        )}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Plan Selection */}
      {showPlans && (
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            {subscription?.active ? 'Alterar Plano' : 'Escolha seu Plano'}
          </h2>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {Object.entries(plans).map(([key, plan]) => (
              <div
                key={key}
                className={`relative p-6 rounded-xl border-2 cursor-pointer transition-all ${
                  selectedPlan === key
                    ? 'border-blue-600 bg-blue-50'
                    : 'border-gray-200 hover:border-blue-300'
                }`}
                onClick={() => setSelectedPlan(key as any)}
              >
                {key === 'trimestral' && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <div className="bg-orange-500 text-white px-3 py-1 rounded-full text-xs font-medium flex items-center">
                      <Star className="h-3 w-3 mr-1" />
                      Mais Popular
                    </div>
                  </div>
                )}
                
                <div className="text-center">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <div className="text-3xl font-bold text-blue-600 mb-2">
                    {plan.price.toLocaleString('pt-BR', {
                      style: 'currency',
                      currency: 'BRL',
                    })}
                  </div>
                  <p className="text-gray-600 mb-4">por {plan.period}</p>
                  
                  {selectedPlan === key && (
                    <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center mx-auto">
                      <Check className="h-4 w-4 text-white" />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Payment Method Selection */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Forma de Pagamento</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <button
                onClick={() => setPaymentMethod('pix')}
                className={`p-4 rounded-lg border-2 transition-all ${
                  paymentMethod === 'pix'
                    ? 'border-blue-600 bg-blue-50'
                    : 'border-gray-200 hover:border-blue-300'
                }`}
              >
                <div className="flex items-center justify-center space-x-3">
                  <QrCode className="h-6 w-6 text-blue-600" />
                  <span className="font-medium">PIX</span>
                </div>
              </button>
              
              <button
                onClick={() => setPaymentMethod('cartão')}
                className={`p-4 rounded-lg border-2 transition-all ${
                  paymentMethod === 'cartão'
                    ? 'border-blue-600 bg-blue-50'
                    : 'border-gray-200 hover:border-blue-300'
                }`}
              >
                <div className="flex items-center justify-center space-x-3">
                  <CreditCard className="h-6 w-6 text-blue-600" />
                  <span className="font-medium">Cartão de Crédito</span>
                </div>
              </button>
            </div>
          </div>

          {/* PIX Payment */}
          {paymentMethod === 'pix' && !showPaymentForm && (
            <div className="text-center">
              <button
                onClick={handleSubscribe}
                disabled={loading}
                className="px-8 py-4 bg-blue-600 text-white text-lg font-semibold rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Assinar com PIX - {plans[selectedPlan].price.toLocaleString('pt-BR', {style: 'currency', currency: 'BRL'})}
              </button>
            </div>
          )}

          {/* Card Payment Form */}
          {paymentMethod === 'cartão' && !showPaymentForm && (
            <div className="text-center">
              <button
                onClick={handleSubscribe}
                className="px-8 py-4 bg-blue-600 text-white text-lg font-semibold rounded-lg hover:bg-blue-700 transition-colors"
              >
                Continuar com Cartão - {plans[selectedPlan].price.toLocaleString('pt-BR', {style: 'currency', currency: 'BRL'})}
              </button>
            </div>
          )}
        </div>
      )}

      {/* Card Payment Form */}
      {showPaymentForm && paymentMethod === 'cartão' && (
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Dados do Cartão</h2>
          
          <form onSubmit={handleCardPayment} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Número do Cartão
                </label>
                <input
                  type="text"
                  value={cardData.number}
                  onChange={(e) => handleCardInputChange('number', e.target.value)}
                  placeholder="0000 0000 0000 0000"
                  maxLength={19}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
              
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nome no Cartão
                </label>
                <input
                  type="text"
                  value={cardData.name}
                  onChange={(e) => setCardData(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="Nome como está no cartão"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Mês de Validade
                </label>
                <select
                  value={cardData.month}
                  onChange={(e) => setCardData(prev => ({ ...prev, month: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                >
                  <option value="">Mês</option>
                  {Array.from({ length: 12 }, (_, i) => (
                    <option key={i + 1} value={String(i + 1).padStart(2, '0')}>
                      {String(i + 1).padStart(2, '0')}
                    </option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Ano de Validade
                </label>
                <select
                  value={cardData.year}
                  onChange={(e) => setCardData(prev => ({ ...prev, year: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                >
                  <option value="">Ano</option>
                  {Array.from({ length: 10 }, (_, i) => (
                    <option key={i} value={2025 + i}>
                      {2025 + i}
                    </option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  CVV
                </label>
                <input
                  type="text"
                  value={cardData.cvv}
                  onChange={(e) => setCardData(prev => ({ ...prev, cvv: e.target.value }))}
                  placeholder="000"
                  maxLength={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  CEP
                </label>
                <input
                  type="text"
                  value={cardData.cep}
                  onChange={(e) => handleCardInputChange('cep', e.target.value)}
                  placeholder="00000-000"
                  maxLength={9}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
              
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Número
                </label>
                <input
                  type="text"
                  value={cardData.address}
                  onChange={(e) => setCardData(prev => ({ ...prev, address: e.target.value }))}
                  placeholder="Número da casa ou do prédio"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
              
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  CPF
                </label>
                <input
                  type="text"
                  value={cardData.cpf}
                  onChange={(e) => handleCardInputChange('cpf', e.target.value)}
                  placeholder="000.000.000-00"
                  maxLength={14}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
            </div>
            
            <div className="flex space-x-4 pt-6">
              <button
                type="button"
                onClick={() => setShowPaymentForm(false)}
                disabled={loading}
                className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Voltar
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Finalizar Pagamento - {plans[selectedPlan].price.toLocaleString('pt-BR', {style: 'currency', currency: 'BRL'})}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* PIX QR Code */}
      {paymentMethod === 'pix' && showPaymentForm && (
        <div className={`bg-white rounded-2xl shadow-xl p-8 ${pixData ? `text-left` : `text-center`}`}>
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Pagamento via PIX</h2>

          {
            pixData &&
            <form onSubmit={handlePixPayment} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    CEP
                  </label>
                  <input
                    type="text"
                    value={cardData.cep}
                    onChange={(e) => handleCardInputChange('cep', e.target.value)}
                    placeholder="00000-000"
                    maxLength={9}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Número
                  </label>
                  <input
                    type="text"
                    value={cardData.address}
                    onChange={(e) => setCardData(prev => ({ ...prev, address: e.target.value }))}
                    placeholder="Número da casa ou do prédio"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
                
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    CPF
                  </label>
                  <input
                    type="text"
                    value={cardData.cpf}
                    onChange={(e) => handleCardInputChange('cpf', e.target.value)}
                    placeholder="000.000.000-00"
                    maxLength={14}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
              </div>
              
              <div className="flex space-x-4 pt-6">
                <button
                  type="button"
                  onClick={() => setShowPaymentForm(false)}
                  disabled={loading}
                  className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Voltar
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Gerar QR Code - {plans[selectedPlan].price.toLocaleString('pt-BR', {style: 'currency', currency: 'BRL'})}
                </button>
              </div>
            </form>
          }
          
          {
            qrCode &&
            <div className="max-w-sm mx-auto">
              <div className="bg-gray-100 p-8 rounded-xl mb-6">
                {/* <QrCode className="h-32 w-32 mx-auto text-gray-400" /> */}
                <img
                    src={`data:image/png;base64,${qrCode}`}
                    alt="QR Code"
                />
              </div>
              
              <p className="text-gray-600 mb-4">
                Escaneie o QR Code acima com o app do seu banco
              </p>
              
              {/* <div className="bg-gray-50 p-4 rounded-lg mb-6">
                <p className="text-sm text-gray-500 mb-2">Código PIX:</p>
                <p className="font-mono text-sm break-all">
                  00020126580014BR.GOV.BCB.PIX0136123e4567-e12b-12d1-a456-426614174000
                </p>
              </div> */}
              
              <div className="text-center">
                <p className="text-2xl font-bold text-blue-600 mb-2">
                  {plans[selectedPlan].price.toLocaleString('pt-BR', {style: 'currency', currency: 'BRL'})}
                </p>
                <p className="text-gray-600">Plano {plans[selectedPlan].name}</p>
              </div>
            </div>
          }
        </div>
      )}
    </div>
  );
};

export default Subscription;