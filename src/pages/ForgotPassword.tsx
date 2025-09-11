import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft, CheckCircle, Play } from 'lucide-react';

import logo from '../assets/images/logo-white.svg';

const ForgotPassword: React.FC = () => {
  const [step, setStep] = useState<'email' | 'sent' | 'reset'>('email');
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSendCode = async (e: React.FormEvent) => {
    // e.preventDefault();
    // setIsLoading(true);
    // setError('');

    // // Simulate API call
    // setTimeout(() => {
    //   setIsLoading(false);
    //   setStep('sent');
    // }, 2000);
    e.preventDefault()
    setIsLoading(true)
    setError('')

    try {
        const response = await fetch(`${import.meta.env.VITE_API}/auth/forgot`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email }),
        })

        if (!response.ok) {
          // setError(response.error)
          throw new Error('Email não encontrado.')
        }

        // const data = await response.json()
        setStep('sent');
        // Aqui você pode salvar o token no localStorage/cookies, ou redirecionar

        // Exemplo: redirecionar
        // router.push('/dashboard')

    } catch (err: any) {
        setError(err.message || 'Email não encontrado.')
    } finally {
        setIsLoading(false)
    }
  };

  const handleVerifyCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
        const response = await fetch(`${import.meta.env.VITE_API}/auth/code`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ code, email }),
        })

        if (!response.ok) {
            throw new Error('Código inválido. Tente novamente.')
        }

        setStep('reset');
        // Aqui você pode salvar o token no localStorage/cookies, ou redirecionar

        // Exemplo: redirecionar
        // router.push('/dashboard')

    } catch (err: any) {
        setError(err.message || 'Código inválido. Tente novamente.')
    } finally {
        setIsLoading(false)
    }

  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    if (newPassword !== confirmPassword) {
      setError('As senhas não coincidem');
      setIsLoading(false);
      return;
    }

    if (newPassword.length < 6) {
      setError('A senha deve ter pelo menos 6 caracteres');
      setIsLoading(false);
      return;
    }

    try {
      const response = await fetch(`${import.meta.env.VITE_API}/auth/reset`, {
          method: 'POST',
          headers: {
              'Content-Type': 'application/json',
          },
          body: JSON.stringify({ password: newPassword, email: email, code: code }),
      })

      if (!response.ok) {
          throw new Error('Senha não alterada. Tente novamente.')
      }

      setError('Senha atualizada com sucesso');

      // setStep('reset');
      // Aqui você pode salvar o token no localStorage/cookies, ou redirecionar

      // Exemplo: redirecionar
      // router.push('/dashboard')

  } catch (err: any) {
      setError(err.message || 'Senha não alterada. Tente novamente')
  } finally {
      setIsLoading(false)
  }

    // Simulate password reset
    // setTimeout(() => {
    //   setIsLoading(false);
    //   // In a real app, you would update the user's password
    //   alert('Senha alterada com sucesso! Faça login com sua nova senha.');
    //   window.location.href = '/login';
    // }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-blue-700 to-orange-500 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center mb-4">
            <img src={logo} alt="XRun" className="h-[40px]"/>
          </div>
          <p className="text-blue-100">Recuperar senha</p>
        </div>

        {/* Form Container */}
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          {/* Step 1: Email Input */}
          {step === 'email' && (
            <>
              <div className="text-center mb-6">
                <Mail className="h-12 w-12 mx-auto text-blue-600 mb-4" />
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Esqueceu sua senha?</h2>
                <p className="text-gray-600">
                  Digite seu e-mail e enviaremos um código para redefinir sua senha
                </p>
              </div>

              <form onSubmit={handleSendCode} className="space-y-6">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    E-mail
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Mail className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                      placeholder="seu@email.com"
                    />
                  </div>
                </div>

                {error && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                    <p className="text-red-600 text-sm">{error}</p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 focus:ring-4 focus:ring-blue-200 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? 'Enviando...' : 'Enviar código'}
                </button>
              </form>
            </>
          )}

          {/* Step 2: Code Verification */}
          {step === 'sent' && (
            <>
              <div className="text-center mb-6">
                <CheckCircle className="h-12 w-12 mx-auto text-green-600 mb-4" />
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Código enviado!</h2>
                <p className="text-gray-600">
                  Enviamos um código de 6 dígitos para <strong>{email}</strong>
                </p>
              </div>

              <form onSubmit={handleVerifyCode} className="space-y-6">
                <div>
                  <label htmlFor="code" className="block text-sm font-medium text-gray-700 mb-2">
                    Código de verificação
                  </label>
                  <input
                    id="code"
                    type="text"
                    value={code}
                    onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    required
                    maxLength={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors text-center text-2xl font-mono tracking-widest"
                    placeholder="000000"
                  />
                  <p className="text-sm text-gray-500 mt-1 text-center">
                    Digite o código de 6 dígitos
                  </p>
                </div>

                {error && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                    <p className="text-red-600 text-sm">{error}</p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isLoading || code.length !== 6}
                  className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 focus:ring-4 focus:ring-blue-200 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? 'Verificando...' : 'Verificar código'}
                </button>

                <div className="text-center">
                  <button
                    type="button"
                    onClick={() => setStep('email')}
                    className="text-blue-600 hover:text-blue-700 text-sm font-medium transition-colors"
                  >
                    Não recebeu o código? Enviar novamente
                  </button>
                </div>
              </form>
            </>
          )}

          {/* Step 3: Reset Password */}
          {step === 'reset' && (
            <>
              <div className="text-center mb-6">
                <CheckCircle className="h-12 w-12 mx-auto text-green-600 mb-4" />
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Criar nova senha</h2>
                <p className="text-gray-600">
                  Digite sua nova senha abaixo
                </p>
              </div>

              <form onSubmit={handleResetPassword} className="space-y-6">
                <div>
                  <label htmlFor="newPassword" className="block text-sm font-medium text-gray-700 mb-2">
                    Nova senha
                  </label>
                  <input
                    id="newPassword"
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    required
                    minLength={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                    placeholder="Digite sua nova senha"
                  />
                </div>

                <div>
                  <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-2">
                    Confirmar nova senha
                  </label>
                  <input
                    id="confirmPassword"
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    minLength={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                    placeholder="Confirme sua nova senha"
                  />
                </div>

                {error && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                    <p className="text-red-600 text-sm">{error}</p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 focus:ring-4 focus:ring-blue-200 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? 'Alterando senha...' : 'Alterar senha'}
                </button>
              </form>
            </>
          )}

          {/* Back to Login */}
          <div className="text-center mt-6 pt-6 border-t border-gray-200">
            <Link
              to="/login"
              className="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-700 font-medium transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Voltar ao login</span>
            </Link>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8">
          <p className="text-blue-100 text-sm">
            © 2025 XRun. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;