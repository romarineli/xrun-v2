import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import ChatMessage from '../components/anamnese/ChatMessage';
import ChatInput from '../components/anamnese/ChatInput';
import ChatButton from '../components/anamnese/ChatButton';
import { useApp } from '../contexts/AppContext';
import { AnamneseData } from '../types';

interface Message {
  type: 'bot' | 'user';
  content: string;
  timestamp: string;
  links: any
}

const Anamnese: React.FC = () => {
  const navigate = useNavigate();
  const { completeAnamnese } = useApp();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const [messages, setMessages] = useState<Message[]>([]);
  const [currentStep, setCurrentStep] = useState(-1);
  const [showInput, setShowInput] = useState(false);
  const [showButtons, setShowButtons] = useState(false);
  const [anamneseData, setAnamneseData] = useState<Partial<AnamneseData>>({});
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);
  const [selectedDays, setSelectedDays] = useState<string[]>([]);

  const symptoms = [
    'Dor abdominal', 'Dor na região lombar', 'Dor no braço ou ombro',
    'Dor nas pernas', 'Dor no peito', 'Dor no quadril',
    'Dor nas articulações', 'Dor no joelho', 'Falta de fôlego',
    'Tendinite', 'Canelite', 'Fascite plantar'
  ];

  const goals = ['Stress', 'Emagrecimento', 'Performance', 'Exercícios Físicos', 'Iniciar na Corrida'];
  const days = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'];

  const [response, setResponse] = useState({
      name: '',
      birth: '',
      gender: '',
      stature: '',
      weight: '',
      email: '',
      phone: '',
      checkup: '',
      health: '',
      medication: '',
      injury: '',
      sleep: '',
      symptoms: '',
      stress: '',
      objectives: '',
      distance: '',
      daily: '',
      password: '',
      difficulty: '',
  });

  const calculateAge = (birthDate: string) => {
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    return age;
  };

  const formatHeight = (height: string) => {
    const heightNum = parseInt(height);
    return `${(heightNum / 100).toFixed(2).replace('.', ',')}m`;
  };

  const formatWeight = (weight: string) => {
    return `${weight}kg`;
  };

  const formatPhone = (phone: string) => {
    const cleaned = phone.replace(/\D/g, '');
    if (cleaned.length === 11) {
      return `(${cleaned.slice(0, 2)}) ${cleaned.slice(2, 7)}-${cleaned.slice(7)}`;
    }
    return phone;
  };

  const addMessage = (type: 'bot' | 'user', content: string, links: any = '') => {
    const message: Message = {
      type,
      content,
      timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      links
    };
    setMessages(prev => [...prev, message]);
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const steps = [
    { // STEP 0
      botMessage: "Aceite de Termos.\n\nPara continuarmos, precisamos da sua aprovação sobre nossos Termos de Uso e Política de Privacidade.\n\nVocê está de acordo com nossos termos?",
      links: [
        { text: "Termos de Uso", url: "https://xrunai.app/termos-de-uso.html", target: "_blank" },
        { text: "Política de Privacidade", url: "https://xrunai.app/politica-de-privacidade.html", target: "_blank" }
      ],
      type: 'button',
      buttons: ['Sim'],
      action: (answer: string) => {
        if (answer === 'Sim') {
          nextStep();
        } else {
          // Reset to beginning
          setCurrentStep(-1);
          setTimeout(() => setCurrentStep(0), 500);
        }
      }
    },
    { // STEP 1
      botMessage: "Seja bem-vindo/a! 😉🙌\n\nQual o seu nome ou apelido?",
      type: 'input',
      inputType: 'text',
      field: 'name',
      action: (answer: string) => {
        setAnamneseData(prev => ({ ...prev, name: answer }));
        nextStep();
      }
    },
    { // STEP 2
      botMessage: "Muito prazer, {name}!\n\nQual a sua data de nascimento?\nPode ficar tranquilo/a, tudo aqui é confidencial 🔒",
      type: 'input',
      inputType: 'date',
      field: 'birth',
      action: (answer: string) => {
        setAnamneseData(prev => ({ ...prev, birthDate: answer }));
        addMessage('bot', `Você tem ${calculateAge(answer)} anos.`);
        nextStep();
      }
    },
    { // STEP 3
      botMessage: "Como você se identifica?\n\nESCOLHA UMA OPÇÃO",
      type: 'button',
      buttons: ['Homem', 'Mulher'],
      field: 'gender',
      action: (answer: string) => {
        setAnamneseData(prev => ({ ...prev, gender: answer as 'Homem' | 'Mulher' }));
        nextStep();
      }
    },
    { // STEP 4
      botMessage: "Qual a sua altura (em cm)?\n(Se for 1,60m digite: 160)",
      type: 'input',
      inputType: 'number',
      field: 'stature',
      action: (answer: string) => {
        setAnamneseData(prev => ({ ...prev, height: parseInt(answer) }));
        addMessage('bot', `Altura: ${formatHeight(answer)}`);
        nextStep();
      }
    },
    { // STEP 5
      botMessage: "E seu peso (em kg)?",
      type: 'input',
      inputType: 'number',
      field: 'weight',
      action: (answer: string) => {
        setAnamneseData(prev => ({ ...prev, weight: parseInt(answer) }));
        addMessage('bot', `Peso: ${formatWeight(answer)}`);
        nextStep();
      }
    },
    { // STEP 6
      botMessage: "Qual o seu e-mail?",
      type: 'input',
      inputType: 'email',
      field: 'email',
      action: async (answer: string) => {
        const retorno = await fetch(`${import.meta.env.VITE_API}/clients/email/${answer}`)
        const data = await retorno.json()
        if(!data.success) {
            const linkLogin = [{ text: "Fazer login", url: "https://coach.xrunai.app", target: "_self" },]
            addMessage('bot', 'Já existe um cadastro com este e-mail, clique no link abaixo para fazer login ou digite outro email', linkLogin)
            setShowInput(true);
        } else {
          setAnamneseData(prev => ({ ...prev, email: answer }));
          nextStep();
        }
      }
    },
    { // STEP 7
      botMessage: "Qual é o seu telefone (WhatsApp)?",
      type: 'input',
      inputType: 'tel',
      maxLength: 15,
      field: 'phone',
      action: (answer: string) => {
        setAnamneseData(prev => ({ ...prev, phone: answer }));
        addMessage('bot', `Telefone: ${formatPhone(answer)}`);
        nextStep();
      }
    },
    { // STEP 8
      botMessage: "Ótimo, vamos adiante!\n\nQuando foi a última vez que você fez check-up (exames laboratoriais e/ou teste ergométrico)?\n\nESCOLHA UMA OPÇÃO",
      type: 'button',
      buttons: ['Nunca fiz', 'Menos de 6 meses', 'Menos de 1 ano', 'Há mais de 1 ano'],
      field: 'checkup',
      action: (answer: string) => {
        setAnamneseData(prev => ({ ...prev, lastCheckup: answer }));
        nextStep();
      }
    },
    { // STEP 9
      botMessage: "Já foi diagnosticado com algum problema de saúde?",
      type: 'button',
      buttons: ['Não', 'Sim'],
      action: (answer: string) => {
        if (answer === 'Não') {
          setAnamneseData(prev => ({ ...prev, healthProblems: 'Não' }));
          setCurrentStep(11); // Skip to next question
        } else {
          nextStep();
        }
      }
    },
    { // STEP 10
      botMessage: "Qual problema de saúde foi diagnosticado?",
      type: 'input',
      inputType: 'text',
      field: 'health',
      action: (answer: string) => {
        setAnamneseData(prev => ({ ...prev, healthProblems: answer }));
        nextStep();
      }
    },
    { // STEP 11
      botMessage: "Atualmente utiliza alguma medicação?",
      type: 'button',
      buttons: ['Não', 'Sim'],
      action: (answer: string) => {
        if (answer === 'Não') {
          setAnamneseData(prev => ({ ...prev, medications: 'Não' }));
          setCurrentStep(13); // Skip to next question
        } else {
          nextStep();
        }
      }
    },
    { // STEP 12
      botMessage: "Qual medicação utiliza?",
      type: 'input',
      inputType: 'text',
      field: 'medication',
      action: (answer: string) => {
        setAnamneseData(prev => ({ ...prev, medications: answer }));
        nextStep();
      }
    },
    { // STEP 13
      botMessage: "Já teve lesão?",
      type: 'button',
      buttons: ['Não', 'Sim'],
      action: (answer: string) => {
        if (answer === 'Não') {
          setAnamneseData(prev => ({ ...prev, injuries: 'Não' }));
          setCurrentStep(15); // Skip to next question
        } else {
          nextStep();
        }
      }
    },
    { // STEP 14
      botMessage: "Qual lesão teve?",
      type: 'input',
      inputType: 'text',
      field: 'injury',
      action: (answer: string) => {
        setAnamneseData(prev => ({ ...prev, injuries: answer }));
        nextStep();
      }
    },
    { // STEP 15
      botMessage: "Número de horas de sono por dia:\n\nESCOLHA UMA OPÇÃO",
      type: 'button',
      buttons: ['Menos de 6h', '6 - 8h', 'Acima de 8h'],
      field: 'sleep',
      action: (answer: string) => {
        setAnamneseData(prev => ({ ...prev, sleepHours: answer }));
        nextStep();
      }
    },
    { // STEP 16
      botMessage: "Como você classifica seu nível de stress?\n\nESCOLHA UMA OPÇÃO",
      type: 'button',
      buttons: ['1', '2', '3', '4', '5'],
      field: 'stress',
      action: (answer: string) => {
        setAnamneseData(prev => ({ ...prev, stressLevel: parseInt(answer) }));
        nextStep();
      }
    },
    { // STEP 17
      botMessage: "Sente algum dos sintomas abaixo:\n\nESCOLHA QUANTAS OPÇÕES QUISER E EM SEGUIDA CLIQUE EM CONTINUAR",
      type: 'multiple',
      options: symptoms,
      field: 'symptoms',
      action: () => {
        setAnamneseData(prev => ({ ...prev, symptoms: selectedSymptoms }));
        nextStep();
      }
    },
    { // STEP 18
      botMessage: "Selecione os objetivos para a elaboração do seu Treinamento:\n\nESCOLHA DE 1 A 3 OPÇÕES",
      type: 'multiple-limited',
      options: goals,
      field: 'objectives',
      limit: 3,
      action: (canContinue: boolean) => {
        if (canContinue && selectedGoals.length > 0) {
          setAnamneseData(prev => ({ ...prev, goals: selectedGoals }));
          nextStep();
        }
      }
    },
    { // STEP 19
      botMessage: "Selecione a distância para a qual deseja treinar:\n\nESCOLHA 1 OPÇÃO",
      type: 'button',
      buttons: ['5Km', '10Km', '21Km', '42Km'],
      field: 'distance',
      action: (answer: string) => {
        setAnamneseData(prev => ({ ...prev, targetDistance: answer }));
        nextStep();
      }
    },
    { // STEP 20
      botMessage: "Quais dias da semana terá disponível para a prática esportiva?\n\nESCOLHA QUANTAS OPÇÕES QUISER",
      type: 'multiple-days',
      options: days,
      field: 'daily',
      action: (selectedDays: string[]) => {
        if (selectedDays.length > 0) {
          setAnamneseData(prev => ({ ...prev, availableDays: selectedDays }));
          nextStep();
        }
      }
    },
    { // STEP 21
      botMessage: "Agora, cadastre uma senha para acessar os treinamentos",
      type: 'input',
      inputType: 'password',
      field: 'password',
      action: (answer: string) => {
        setAnamneseData(prev => ({ ...prev, password: answer }));
        nextStep();
      }
    },
    { // STEP 22
      botMessage: "Para finalizar, liste quais as dificuldades encontradas para seguir um programa de treinamento?",
      type: 'input',
      inputType: 'text',
      field: 'difficulty',
      action: (answer: string) => {
        setAnamneseData(prev => ({ ...prev, difficulties: answer }));
        nextStep();
      }
    },
    { // STEP 23
      botMessage: "Perfeito! Essas são as informações que precisamos.\n\nAgora você pode fazer o teste de 12 minutos para avaliarmos seu condicionamento físico atual e criarmos treinos personalizados para você!",
      type: 'button',
      buttons: ['Ir para o Teste'],
      action: async () => {
        addMessage('bot', 'Estamos salvando suas informações, aguarde somente alguns segundos.')
        const retorno = await fetch(`${import.meta.env.VITE_API}/clients`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ response }),
        })
        const data = await retorno.json()
        if(data.success) {
          completeAnamnese(data);
          navigate('/test');
        } else {
          console.log('ops erro', data)
        }
      }
    }
  ];

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(prev => prev + 1);
    }
  };

  useEffect(() => {
    // Initial message
    if (currentStep === -1) {
      
      setTimeout(() => {
        addMessage('bot', "Olá! Faço parte do time de performance aqui na XRun.\n\nPor favor, responda as questões abaixo com sinceridade. Elas serão levadas em consideração para a elaboração dos seus treinos, identificação do seu perfil perante o grupo e para fins estatísticos.\n\nAs informações aqui prestadas, assim como o seu nome, NÃO serão fornecidas a terceiros e serão mantidos em sigilo.");
        
        setTimeout(() => {
          setShowButtons(true);
        }, 1000);
      }, 500);
      return;
    }

    if (currentStep < steps.length) {
      const step = steps[currentStep];
      let message = step.botMessage;
      let links = step?.links;
      
      // Replace placeholders
      if (anamneseData.name) {
        message = message.replace('{name}', anamneseData.name);
      }

      setTimeout(() => {
        addMessage('bot', message, links);
        
        setTimeout(() => {
          setShowInput(step.type === 'input');
          setShowButtons(step.type === 'button' || step.type === 'multiple' || step.type === 'multiple-limited' || step.type === 'multiple-days');
        }, 500);
      }, 500);
    }
  }, [currentStep]);

  const formatDate = (dateString: string) => {
    const [year, month, day] = dateString.split('-').map(Number);
    return `${String(day).padStart(2, '0')}/${String(month).padStart(2, '0')}/${year}`;
  };

  const handleInputSubmit = (answer: string, type: any, field: any) => {
    answer = type === 'date' ? formatDate(answer) : answer
    setResponse((prev) => ({
        ...prev, // Mantém os valores antigos
        [field]: answer, // Atualiza apenas o campo alterado
    }));
    addMessage('user', answer);
    setShowInput(false);

    
    setTimeout(() => {
      steps[currentStep].action(answer);
    }, 500);
  };

  // Handle initial "Comece Agora" button
  const handleStartButton = () => {
    addMessage('user', 'Comece Agora');
    setShowButtons(false);
    setTimeout(() => {
      setCurrentStep(0);
    }, 500);
  };

  const handleButtonClick = (answer: string, field: any) => {
    setResponse((prev) => ({
        ...prev, // Mantém os valores antigos
        [field]: answer, // Atualiza apenas o campo alterado
    }))
    addMessage('user', answer);
    setShowButtons(false);
    
    setTimeout(() => {
      steps[currentStep].action(answer);
    }, 500);
  };

  const handleMultipleSelection = (option: string) => {
    if (steps[currentStep].type === 'multiple-days') {
      setSelectedDays(prev => 
        prev.includes(option) 
          ? prev.filter(d => d !== option)
          : [...prev, option]
      );
      return;
    }
    
    if (steps[currentStep].type === 'multiple') {
      setSelectedSymptoms(prev => 
        prev.includes(option) 
          ? prev.filter(s => s !== option)
          : [...prev, option]
      );
    } else if (steps[currentStep].type === 'multiple-limited') {
      setSelectedGoals(prev => {
        if (prev.includes(option)) {
          return prev.filter(g => g !== option);
        } else if (prev.length < 3) {
          return [...prev, option];
        }
        return prev;
      });
    }
  };

  const handleContinueMultiple = (field: any) => {
    const step = steps[currentStep];
    if (step.type === 'multiple') {
      setResponse((prev) => ({
          ...prev, // Mantém os valores antigos
          [field]: selectedSymptoms.join(', '), // Atualiza apenas o campo alterado
      }))
      addMessage('user', `Sintomas selecionados: ${selectedSymptoms.join(', ')}`);
      setShowButtons(false);
      setTimeout(() => {
        step.action();
      }, 500);
    } else if (step.type === 'multiple-limited') {
      if (selectedGoals.length === 0) {
        return; // Don't continue if no goals selected
      }
      setResponse((prev) => ({
          ...prev, // Mantém os valores antigos
          [field]: selectedGoals.join(', '), // Atualiza apenas o campo alterado
      }))
      addMessage('user', `Objetivos selecionados: ${selectedGoals.join(', ')}`);
      setShowButtons(false);
      setTimeout(() => {
        step.action(true);
      }, 500);
    } else if (step.type === 'multiple-days') {
      if (selectedDays.length === 0) {
        return; // Don't continue if no days selected
      }
      setResponse((prev) => ({
          ...prev, // Mantém os valores antigos
          [field]: selectedDays.join(', '), // Atualiza apenas o campo alterado
      }))
      addMessage('user', `Dias selecionados: ${selectedDays.join(', ')}`);
      setShowButtons(false);
      setTimeout(() => {
        step.action(selectedDays);
      }, 500);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-orange-50 overflow-hidden">
      <div className="container mx-auto max-w-2xl p-4 h-screen flex flex-col">
        {/* Header */}
        <div className="text-center py-6">
          <h1 className="text-3xl font-bold text-blue-600 mb-2">XRun</h1>
          <p className="text-gray-600">Anamnese Personalizada</p>
        </div>

        {/* Chat Area */}
        <div className="flex-1 bg-white rounded-2xl shadow-xl p-6 flex flex-col overflow-y-auto">
          <div className="flex-1">
            {messages.map((message, index) => (
              <ChatMessage
                key={index}
                type={message.type}
                message={message.content}
                timestamp={message.timestamp}
                links={message.links}
              />
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="mt-4">
            {/* Initial Start Button */}
            {currentStep === -1 && showButtons && (
              <div className="text-center">
                <ChatButton onClick={handleStartButton}>
                  Comece Agora
                </ChatButton>
              </div>
            )}

            {showInput && currentStep < steps.length && (
              <ChatInput
                onSend={(value: any) => handleInputSubmit(value, steps[currentStep].inputType, steps[currentStep].field)}
                type={steps[currentStep].inputType}
                placeholder={
                  steps[currentStep].inputType === 'date' 
                    ? 'dd/mm/aaaa' 
                    : steps[currentStep].inputType === 'password'
                    ? 'Digite sua senha...'
                    : 'Digite sua resposta...'
                }
                maxLength={steps[currentStep].maxLength}
              />
            )}

            {showButtons && currentStep < steps.length && currentStep !== -1 && (
              <div className="space-y-3">
                {steps[currentStep].type === 'button' && (
                  <div className="flex flex-wrap gap-2">
                    {steps[currentStep].buttons?.map((button, index) => (
                      <ChatButton
                        key={index}
                        onClick={() => handleButtonClick(button, steps[currentStep].field)}
                      >
                        {button}
                      </ChatButton>
                    ))}
                  </div>
                )}

                {(steps[currentStep].type === 'multiple' || steps[currentStep].type === 'multiple-limited') && (
                  <div className="space-y-3">
                    {steps[currentStep].type === 'multiple-limited' && (
                      <p className="text-sm text-gray-600 text-center">
                        Selecione de 1 a 3 opções ({selectedGoals.length}/3)
                      </p>
                    )}
                    <div className="grid grid-cols-2 gap-2">
                      {steps[currentStep].options?.map((option, index) => {
                        const isSelected = steps[currentStep].type === 'multiple' 
                          ? selectedSymptoms.includes(option)
                          : selectedGoals.includes(option);
                        
                        return (
                          <button
                            key={index}
                            onClick={() => handleMultipleSelection(option)}
                            disabled={steps[currentStep].type === 'multiple-limited' && !isSelected && selectedGoals.length >= 3}
                            className={`p-3 text-sm rounded-lg border transition-all ${
                              isSelected
                                ? 'bg-blue-600 text-white border-blue-600'
                                : 'bg-white text-gray-700 border-gray-300 hover:border-blue-300 disabled:opacity-50 disabled:cursor-not-allowed'
                            }`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                    <div className="text-center">
                      <ChatButton 
                        onClick={() => handleContinueMultiple(steps[currentStep].field)}
                        disabled={steps[currentStep].type === 'multiple-limited' && selectedGoals.length === 0}
                      >
                        Continuar
                      </ChatButton>
                    </div>
                  </div>
                )}

                {steps[currentStep].type === 'multiple-days' && (
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-2">
                      {days.map((day, index) => {
                        const isSelected = selectedDays.includes(day);
                        return (
                        <button
                          key={index}
                          onClick={() => handleMultipleSelection(day)}
                          className={`p-3 text-sm rounded-lg border transition-all ${
                            isSelected
                              ? 'bg-blue-600 text-white border-blue-600'
                              : 'bg-white text-gray-700 border-gray-300 hover:border-blue-300'
                          }`}
                        >
                          {day}
                        </button>
                        );
                      })}
                    </div>
                    <div className="text-center">
                      <ChatButton 
                        onClick={() => handleContinueMultiple(steps[currentStep].field)}
                        disabled={selectedDays.length === 0}
                      >
                        Continuar
                      </ChatButton>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Anamnese;