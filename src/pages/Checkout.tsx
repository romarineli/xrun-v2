import React, { useState } from 'react';
import { MapPin, CreditCard, QrCode, Check, ArrowLeft } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { useNavigate } from 'react-router-dom';
import { SavedCard } from '../types';

const Checkout: React.FC = () => {
  const { cart, clearCart } = useApp();
  const navigate = useNavigate();
  
  const [step, setStep] = useState<'shipping' | 'payment' | 'success'>('shipping');
  const [shippingMethod, setShippingMethod] = useState<'delivery' | 'pickup'>('delivery');
  const [cep, setCep] = useState('');
  const [shippingCost, setShippingCost] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState<'pix' | 'card'>('pix');
  const [selectedCard, setSelectedCard] = useState<string>('');
  const [showNewCard, setShowNewCard] = useState(false);
  const [newCard, setNewCard] = useState({
    number: '',
    name: '',
    month: '',
    year: '',
    cvv: ''
  });

  const savedCards: SavedCard[] = [
    { id: '1', lastFour: '1234', brand: 'Visa', name: 'João Silva' },
    { id: '2', lastFour: '5678', brand: 'Mastercard', name: 'João Silva' }
  ];

  const subtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const total = subtotal + shippingCost;

  const formatCEP = (value: string) => {
    const v = value.replace(/\D/g, '');
    return v.replace(/(\d{5})(\d{3})/, '$1-$2');
  };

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

  const calculateShipping = () => {
    if (shippingMethod === 'pickup') {
      setShippingCost(0);
    } else {
      // Mock shipping calculation
      setShippingCost(15.90);
    }
    setStep('payment');
  };

  const processPayment = () => {
    // Mock payment processing
    setTimeout(() => {
      clearCart();
      setStep('success');
    }, 2000);
  };

  if (cart.length === 0 && step !== 'success') {
    return (
      <div className="max-w-2xl mx-auto text-center py-20">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Carrinho vazio</h1>
        <p className="text-gray-600 mb-6">Adicione produtos ao carrinho para continuar</p>
        <button
          onClick={() => navigate('/store')}
          className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
        >
          Ir para Loja
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <button
          onClick={() => navigate('/store')}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors"
        >
          <ArrowLeft className="h-5 w-5 text-gray-600" />
        </button>
        <h1 className="text-3xl font-bold text-gray-900">Finalizar Compra</h1>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center justify-center space-x-8 mb-8">
        <div className={`flex items-center space-x-2 ${step === 'shipping' ? 'text-purple-600' : step === 'payment' || step === 'success' ? 'text-green-600' : 'text-gray-400'}`}>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step === 'shipping' ? 'bg-purple-600 text-white' : step === 'payment' || step === 'success' ? 'bg-green-600 text-white' : 'bg-gray-200'}`}>
            {step === 'payment' || step === 'success' ? <Check className="h-4 w-4" /> : '1'}
          </div>
          <span className="font-medium">Entrega</span>
        </div>
        
        <div className={`flex items-center space-x-2 ${step === 'payment' ? 'text-purple-600' : step === 'success' ? 'text-green-600' : 'text-gray-400'}`}>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step === 'payment' ? 'bg-purple-600 text-white' : step === 'success' ? 'bg-green-600 text-white' : 'bg-gray-200'}`}>
            {step === 'success' ? <Check className="h-4 w-4" /> : '2'}
          </div>
          <span className="font-medium">Pagamento</span>
        </div>
        
        <div className={`flex items-center space-x-2 ${step === 'success' ? 'text-green-600' : 'text-gray-400'}`}>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step === 'success' ? 'bg-green-600 text-white' : 'bg-gray-200'}`}>
            {step === 'success' ? <Check className="h-4 w-4" /> : '3'}
          </div>
          <span className="font-medium">Confirmação</span>
        </div>
      </div>

      <div className={`grid gap-8 ${step === 'success' ? 'lg:grid-cols-1' : 'lg:grid-cols-3'}`}>
        {/* Main Content */}
        <div className="lg:col-span-2">
          {/* Shipping Step */}
          {step === 'shipping' && (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <MapPin className="h-6 w-6 mr-2" />
                Entrega
              </h2>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-4">
                    Método de Entrega
                  </label>
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      onClick={() => setShippingMethod('delivery')}
                      className={`p-4 border-2 rounded-lg transition-all ${
                        shippingMethod === 'delivery'
                          ? 'border-purple-600 bg-purple-50'
                          : 'border-gray-200 hover:border-purple-300'
                      }`}
                    >
                      <div className="text-center">
                        <MapPin className="h-6 w-6 mx-auto mb-2 text-purple-600" />
                        <div className="font-medium">Entrega</div>
                        <div className="text-sm text-gray-500">5-7 dias úteis</div>
                      </div>
                    </button>
                    
                    <button
                      onClick={() => setShippingMethod('pickup')}
                      className={`p-4 border-2 rounded-lg transition-all ${
                        shippingMethod === 'pickup'
                          ? 'border-purple-600 bg-purple-50'
                          : 'border-gray-200 hover:border-purple-300'
                      }`}
                    >
                      <div className="text-center">
                        <Check className="h-6 w-6 mx-auto mb-2 text-purple-600" />
                        <div className="font-medium">Retirada</div>
                        <div className="text-sm text-gray-500">Grátis</div>
                      </div>
                    </button>
                  </div>
                </div>

                {shippingMethod === 'delivery' && (
                  <div>
                    <label htmlFor="cep" className="block text-sm font-medium text-gray-700 mb-2">
                      CEP para Entrega
                    </label>
                    <input
                      id="cep"
                      type="text"
                      value={cep}
                      onChange={(e) => setCep(formatCEP(e.target.value))}
                      placeholder="00000-000"
                      maxLength={9}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                )}

                <button
                  onClick={calculateShipping}
                  disabled={shippingMethod === 'delivery' && cep.length < 9}
                  className="w-full bg-purple-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Continuar para Pagamento
                </button>
              </div>
            </div>
          )}

          {/* Payment Step */}
          {step === 'payment' && (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <CreditCard className="h-6 w-6 mr-2" />
                Pagamento
              </h2>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-4">
                    Método de Pagamento
                  </label>
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      onClick={() => setPaymentMethod('pix')}
                      className={`p-4 border-2 rounded-lg transition-all ${
                        paymentMethod === 'pix'
                          ? 'border-purple-600 bg-purple-50'
                          : 'border-gray-200 hover:border-purple-300'
                      }`}
                    >
                      <div className="text-center">
                        <QrCode className="h-6 w-6 mx-auto mb-2 text-purple-600" />
                        <div className="font-medium">PIX</div>
                        <div className="text-sm text-gray-500">Instantâneo</div>
                      </div>
                    </button>
                    
                    <button
                      onClick={() => setPaymentMethod('card')}
                      className={`p-4 border-2 rounded-lg transition-all ${
                        paymentMethod === 'card'
                          ? 'border-purple-600 bg-purple-50'
                          : 'border-gray-200 hover:border-purple-300'
                      }`}
                    >
                      <div className="text-center">
                        <CreditCard className="h-6 w-6 mx-auto mb-2 text-purple-600" />
                        <div className="font-medium">Cartão</div>
                        <div className="text-sm text-gray-500">Crédito</div>
                      </div>
                    </button>
                  </div>
                </div>

                {paymentMethod === 'card' && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-3">
                        Cartões Salvos
                      </label>
                      <div className="space-y-2">
                        {savedCards.map((card) => (
                          <button
                            key={card.id}
                            onClick={() => setSelectedCard(card.id)}
                            className={`w-full p-4 border-2 rounded-lg text-left transition-all ${
                              selectedCard === card.id
                                ? 'border-purple-600 bg-purple-50'
                                : 'border-gray-200 hover:border-purple-300'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <div>
                                <div className="font-medium">{card.brand} •••• {card.lastFour}</div>
                                <div className="text-sm text-gray-500">{card.name}</div>
                              </div>
                              {selectedCard === card.id && (
                                <Check className="h-5 w-5 text-purple-600" />
                              )}
                            </div>
                          </button>
                        ))}
                        
                        <button
                          onClick={() => setShowNewCard(true)}
                          className="w-full p-4 border-2 border-dashed border-gray-300 rounded-lg text-center text-gray-600 hover:border-purple-300 hover:text-purple-600 transition-all"
                        >
                          + Adicionar Novo Cartão
                        </button>
                      </div>
                    </div>

                    {showNewCard && (
                      <div className="space-y-4 p-4 border border-gray-200 rounded-lg">
                        <h3 className="font-medium text-gray-900">Novo Cartão</h3>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Número do Cartão
                          </label>
                          <input
                            type="text"
                            value={newCard.number}
                            onChange={(e) => setNewCard(prev => ({ ...prev, number: formatCardNumber(e.target.value) }))}
                            placeholder="0000 0000 0000 0000"
                            maxLength={19}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                          />
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Nome no Cartão
                          </label>
                          <input
                            type="text"
                            value={newCard.name}
                            onChange={(e) => setNewCard(prev => ({ ...prev, name: e.target.value }))}
                            placeholder="Nome como está no cartão"
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                          />
                        </div>
                        
                        <div className="grid grid-cols-3 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Mês
                            </label>
                            <select
                              value={newCard.month}
                              onChange={(e) => setNewCard(prev => ({ ...prev, month: e.target.value }))}
                              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            >
                              <option value="">MM</option>
                              {Array.from({ length: 12 }, (_, i) => (
                                <option key={i + 1} value={String(i + 1).padStart(2, '0')}>
                                  {String(i + 1).padStart(2, '0')}
                                </option>
                              ))}
                            </select>
                          </div>
                          
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Ano
                            </label>
                            <select
                              value={newCard.year}
                              onChange={(e) => setNewCard(prev => ({ ...prev, year: e.target.value }))}
                              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            >
                              <option value="">AAAA</option>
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
                              value={newCard.cvv}
                              onChange={(e) => setNewCard(prev => ({ ...prev, cvv: e.target.value }))}
                              placeholder="000"
                              maxLength={4}
                              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                <button
                  onClick={processPayment}
                  disabled={paymentMethod === 'card' && !selectedCard && !showNewCard}
                  className="w-full bg-purple-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Finalizar Pagamento - R$ {total.toFixed(2).replace('.', ',')}
                </button>
              </div>
            </div>
          )}

          {/* Success Step */}
          {step === 'success' && (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Check className="h-8 w-8 text-green-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Compra Realizada com Sucesso!</h2>
              <p className="text-gray-600 mb-8">
                Seu pedido foi processado e você receberá um e-mail de confirmação em breve.
              </p>
              <div className="space-y-4">
                <button
                  onClick={() => navigate('/store')}
                  className="w-full bg-purple-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-purple-700 transition-colors"
                >
                  Continuar Comprando
                </button>
                <button
                  onClick={() => navigate('/dashboard')}
                  className="w-full border border-gray-300 text-gray-700 py-3 px-4 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
                >
                  Voltar aos Treinos
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Order Summary */}
        {step !== 'success' && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Resumo do Pedido</h3>
            
            <div className="space-y-4 mb-6">
              {cart.map((item) => (
                <div key={item.product.id} className="flex items-center space-x-3">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-12 h-12 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900 text-sm">{item.product.name}</h4>
                    <p className="text-gray-500 text-sm">Qtd: {item.quantity}</p>
                  </div>
                  <p className="font-semibold text-gray-900">
                    R$ {(item.product.price * item.quantity).toFixed(2).replace('.', ',')}
                  </p>
                </div>
              ))}
            </div>
            
            <div className="border-t border-gray-200 pt-4 space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal:</span>
                <span className="font-medium">R$ {subtotal.toFixed(2).replace('.', ',')}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Frete:</span>
                <span className="font-medium">
                  {shippingCost === 0 ? 'Grátis' : `R$ ${shippingCost.toFixed(2).replace('.', ',')}`}
                </span>
              </div>
              <div className="flex justify-between text-lg font-bold border-t border-gray-200 pt-2">
                <span>Total:</span>
                <span className="text-purple-600">R$ {total.toFixed(2).replace('.', ',')}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Checkout;