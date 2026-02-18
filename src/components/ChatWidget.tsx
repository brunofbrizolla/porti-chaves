import { useState, useRef, useEffect } from 'react';

interface Message {
  id: string;
  type: 'bot' | 'user';
  text: string;
  timestamp: Date;
  options?: string[];
}

type ChatStep = 'greeting' | 'name' | 'contact' | 'intent' | 'which_service' | 'summarize_service' | 'service' | 'complete';

const serviceSummaries: Record<string, string> = {
  'Abertura de Portas': 'O nosso serviço de abertura de portas é realizado 24h por dia. Técnicos qualificados abrem a sua porta sem danificar a fechadura sempre que possível, garantindo rapidez e segurança.',
  'Mudança de Fechaduras': 'Substituímos a sua fechadura antiga por modelos mais seguros e modernos. Trabalhamos com todas as marcas e oferecemos soluções anti-gazua e anti-furo.',
  'Reparação de Fechaduras': 'Reparamos fechaduras encravadas ou com mau funcionamento. Uma solução económica para recuperar a segurança da sua porta sem necessidade de substituição total.',
  'Instalação Mola': 'Instalação e afinação de molas de porta (mola aérea ou de pavimento) para garantir o fecho suave e controlado, ideal para condomínios e lojas.',
  'Programação de Comandos': 'Fazemos duplicação e programação de comandos de garagem, portões e chaves automóvel. Soluções rápidas e compatíveis com a maioria das marcas.',
  'Porta Blindada': 'Serviços especializados em portas blindadas, incluindo abertura, reparação e substituição de cilindros de alta segurança.',
  'Outro': 'Temos uma equipa versátil pronta para qualquer desafio em serralharia e segurança. Diga-nos o que precisa e encontraremos a solução ideal.'
};

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentStep, setCurrentStep] = useState<ChatStep>('greeting');
  const [userData, setUserData] = useState({
    name: '',
    telefone: '',
    service: ''
  });
  const [inputValue, setInputValue] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [hasShownScrollMessage, setHasShownScrollMessage] = useState(false);
  const [showNotification, setShowNotification] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Avatar image - Using logo or generic support avatar
  const chatButtonImage = '/images/Atendente_chatbot_feminino.webp';
  const whatsappNumber = '351966054800';

  useEffect(() => {
    console.log('ChatWidget mounted - PORTICHAVES version');
    if (isOpen && currentStep === 'greeting' && messages.length === 0) {
      // Initialize chat with greeting when opened for the first time
      const greetingMessage: Message = {
        id: Date.now().toString(),
        type: 'bot',
        text: 'Olá! Sou a Marta, assistente da PORTICHAVES. Como posso ajudá-lo hoje? Para começarmos, qual é o seu nome?',
        timestamp: new Date()
      };
      setMessages([greetingMessage]);
      setCurrentStep('name');
    }
  }, [isOpen, currentStep, messages.length]);

  // Improved scroll logic
  useEffect(() => {
    const lastMessage = messages[messages.length - 1];
    if (lastMessage?.type === 'user') {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    } else if (lastMessage?.type === 'bot') {
      // Find the message element by ID and scroll to its top
      const msgElement = document.getElementById(`msg-${lastMessage.id}`);
      if (msgElement) {
        msgElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [messages]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen, currentStep]);

  // Detect when user scrolls to "Fale agora" section
  useEffect(() => {
    const section = document.getElementById('fale-agora-section');

    if (!section) return;

    if (hasShownScrollMessage) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio > 0.2) {
            setShowNotification(true);
            setHasShownScrollMessage(true);

            setTimeout(() => {
              setShowNotification(false);
            }, 6000);

            observer.disconnect();
          }
        });
      },
      {
        threshold: 0.2,
        rootMargin: '-50px'
      }
    );

    observer.observe(section);

    return () => {
      observer.disconnect();
    };
  }, [hasShownScrollMessage]);

  const validateContact = (contact: string): boolean => {
    // Check for email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailRegex.test(contact)) return true;

    // Check for phone
    const cleaned = contact.replace(/[\s\-\(\)]/g, '');
    return /^[\d\+]{9,15}$/.test(cleaned);
  };

  const addBotMessage = (text: string, options?: string[]) => {
    const botMessage: Message = {
      id: Date.now().toString(),
      type: 'bot',
      text,
      timestamp: new Date(),
      options
    };
    setMessages(prev => [...prev, botMessage]);
  };

  const addUserMessage = (text: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      text,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, userMessage]);
  };

  const serviceOptions = [
    'Abertura de Portas',
    'Mudança de Fechaduras',
    'Reparação de Fechaduras',
    'Instalação Mola',
    'Programação de Comandos',
    'Porta Blindada',
    'Outro'
  ];

  const processUserMessage = async (text: string) => {
    addUserMessage(text);

    // Process based on current step
    switch (currentStep) {
      case 'name':
        setUserData(prev => ({ ...prev, name: text }));
        addBotMessage(`Prazer em conhecê-lo, ${text}! Para podermos entrar em contacto, poderia deixar o seu telemóvel ou e-mail?`);
        setCurrentStep('contact');
        break;

      case 'contact':
        if (!validateContact(text)) {
          addBotMessage('Por favor, insira um telemóvel ou e-mail válido para que possamos responder.');
          return;
        }
        setUserData(prev => ({ ...prev, telefone: text }));
        addBotMessage('Obrigado! O que gostaria de fazer agora?', ['Fazer um orçamento', 'Saber mais sobre um serviço']);
        setCurrentStep('intent');
        break;

      case 'intent':
        if (text === 'Fazer um orçamento') {
          addBotMessage('Com certeza! Qual serviço pretende orçamentar?', serviceOptions);
          setCurrentStep('service');
        } else if (text === 'Saber mais sobre um serviço') {
          addBotMessage('Sobre qual serviço gostaria de saber mais?', serviceOptions);
          setCurrentStep('which_service');
        } else {
          addBotMessage('Pode escolher uma das opções abaixo:', ['Fazer um orçamento', 'Saber mais sobre um serviço']);
        }
        break;

      case 'which_service':
        const summary = serviceSummaries[text] || serviceSummaries['Outro'];
        setUserData(prev => ({ ...prev, service: text }));
        addBotMessage(`${summary}\n\nGostaria de aproveitar e solicitar um orçamento gratuito para este serviço?`, ['Sim, por favor', 'Agora não, obrigado']);
        setCurrentStep('summarize_service');
        break;

      case 'summarize_service':
        if (text === 'Sim, por favor') {
          setIsSending(true);

          try {
            // Send data to FormSubmit.co via AJAX
            await fetch("https://formsubmit.co/ajax/portichavesptc@hotmail.com", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
              },
              body: JSON.stringify({
                name: userData.name,
                phone: userData.telefone,
                service: userData.service,
                message: `Novo pedido de orçamento via Chatbot: ${userData.service}`,
                _subject: `Novo Lead do Chat: ${userData.service}`,
                _template: "table"
              })
            });

            setIsSending(false);
            addBotMessage(`Excelente, ${userData.name}! Recebemos o seu pedido para "${userData.service}". A nossa equipa entrará em contacto em breve para dar seguimento ao seu orçamento.`);
            setCurrentStep('complete');

          } catch (error) {
            console.error("Erro ao enviar chat:", error);
            setIsSending(false);
            addBotMessage(`Ocorreu um erro técnico, ${userData.name}. Por favor, ligue-nos diretamente para o 966 054 800.`);
            setCurrentStep('complete');
          }

        } else {
          addBotMessage('Sem problemas! Se precisar de mais alguma coisa, estamos por aqui. Obrigado!');
          setCurrentStep('complete');
        }
        break;

      case 'service':
        setUserData(prev => ({ ...prev, service: text }));
        setIsSending(true);
        await new Promise(resolve => setTimeout(resolve, 1000));
        setIsSending(false);
        addBotMessage('Obrigado pelas informações! A nossa equipa entrará em contacto em breve para dar seguimento ao seu pedido e agendar uma visita se necessário. Obrigado por escolher a PORTICHAVES!');
        setCurrentStep('complete');
        break;
    }
  };

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;
    const text = inputValue.trim();
    setInputValue('');
    processUserMessage(text);
  };

  const handleOptionClick = (option: string) => {
    processUserMessage(option);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const resetChat = () => {
    setMessages([]);
    setCurrentStep('greeting');
    setUserData({
      name: '',
      telefone: '',
      service: ''
    });
    setInputValue('');
    setHasShownScrollMessage(false);
    setShowNotification(false);
  };

  const toggleChat = () => {
    if (isOpen) {
      if (currentStep === 'complete') {
        resetChat();
      }
      setIsOpen(false);
    } else {
      if (currentStep === 'complete' || messages.length === 0) {
        resetChat();
      }
      setIsOpen(true);
    }
  };

  return (
    <>
      {/* Floating Chat Button */}
      <div className="fixed bottom-28 right-6 z-50 w-16 h-16">
        {!isOpen && (
          <>
            <div className="absolute inset-0 rounded-full animate-ping-ring" style={{ animationDelay: '0s' }}>
              <div className="w-full h-full rounded-full bg-segredo-yellow/20 border-2 border-segredo-yellow/40"></div>
            </div>
          </>
        )}

        {!isOpen && (
          <button
            onClick={toggleChat}
            className="relative w-16 h-16 rounded-full shadow-lg flex items-center justify-center transition-all duration-300 transform overflow-hidden scale-100 hover:scale-110 bg-white border-2 border-segredo-yellow active:scale-95"
            aria-label="Abrir chat"
          >
            <img
              src={chatButtonImage}
              alt="Chat"
              className="w-full h-full object-cover rounded-full relative z-10"
            />
          </button>
        )}
      </div>

      {/* Floating WhatsApp Button */}
      <a
        href={`https://wa.me/${whatsappNumber}?text=Olá,%20gostaria%20de%20solicitar%20um%20orçamento`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full bg-[#25D366] hover:bg-[#20BA5A] shadow-lg flex items-center justify-center transition-all duration-300 transform hover:scale-110 active:scale-95"
        aria-label="Contatar via WhatsApp"
      >
        <i className="ri-whatsapp-line text-3xl text-white"></i>
      </a>

      {/* Notification Balloon */}
      {showNotification && (
        <div className="fixed bottom-44 right-6 z-50 max-w-xs animate-fade-in">
          <div className="bg-white rounded-lg shadow-2xl p-4 border border-gray-200 relative">
            <button
              onClick={() => setShowNotification(false)}
              className="absolute top-2 right-2 w-6 h-6 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors z-10"
            >
              <i className="ri-close-line text-sm text-gray-600"></i>
            </button>
            <div className="flex items-start gap-3 pr-6">
              <img
                src={chatButtonImage}
                alt="Atendente"
                className="w-10 h-10 rounded-full border-2 border-segredo-yellow object-cover flex-shrink-0"
              />
              <div className="flex-1">
                <p className="text-sm font-semibold text-gray-800 mb-1">Assistente Online</p>
                <p className="text-sm text-gray-700 leading-relaxed">
                  Olá! Sou a Marta. Alguma dúvida sobre abertura de portas ou fechaduras?
                </p>
              </div>
            </div>
            <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-full">
              <div className="w-0 h-0 border-l-8 border-r-8 border-t-8 border-transparent border-t-white"></div>
            </div>
          </div>
        </div>
      )}

      {/* Chat Window */}
      <div
        className={`fixed bottom-6 right-6 z-[60] w-[450px] max-w-[calc(100vw-2rem)] h-[600px] max-h-[80vh] bg-white rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.15)] flex flex-col transition-all duration-300 transform origin-bottom-right ${isOpen
          ? 'opacity-100 translate-y-0 scale-100'
          : 'opacity-0 translate-y-4 scale-95 pointer-events-none'
          }`}
      >
        {/* Chat Header */}
        <div className="bg-gradient-to-r from-segredo-yellow to-segredo-yellow-hover text-white p-3 rounded-t-xl flex items-center gap-4 relative shadow-md">
          <button
            onClick={toggleChat}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
          >
            <i className="ri-close-line text-xl text-white"></i>
          </button>
          <div className="relative">
            <img
              src={chatButtonImage}
              alt="Atendente"
              className="w-12 h-12 rounded-full border-2 border-white object-cover bg-white"
            />
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 border-2 border-white rounded-full"></div>
          </div>
          <div>
            <h3 className="font-bold text-lg leading-tight">Marta | PORTICHAVES</h3>
            <p className="text-xs text-white/80 flex items-center gap-1">
              <span className="w-2 h-2 bg-green-400 rounded-full"></span>
              Online 24h
            </p>
          </div>
        </div>

        {/* Messages Container */}
        <div className="flex-1 overflow-y-auto p-5 bg-[#F8FAFC] space-y-5 scrollbar-thin scrollbar-thumb-gray-200">
          {messages.map((message) => (
            <div
              key={message.id}
              id={`msg-${message.id}`}
              className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'} animate-message-in`}
            >
              <div
                className={`max-w-[85%] rounded-2xl p-4 shadow-sm ${message.type === 'user'
                  ? 'bg-segredo-yellow text-white rounded-tr-none'
                  : 'bg-white text-gray-800 rounded-tl-none border border-gray-100'
                  }`}
              >
                <p className="text-[15px] leading-relaxed whitespace-pre-wrap">{message.text}</p>
                <div className={`text-[10px] mt-2 flex justify-end ${message.type === 'user' ? 'text-white/70' : 'text-gray-400'}`}>
                  {message.timestamp.toLocaleTimeString('pt-PT', {
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </div>
                {message.options && (
                  <div className="mt-4 flex flex-col gap-2">
                    {message.options.map((option) => (
                      <button
                        key={option}
                        onClick={() => handleOptionClick(option)}
                        className="text-sm bg-gray-50 border border-segredo-yellow/30 text-segredo-yellow-hover px-4 py-2.5 rounded-xl hover:bg-segredo-yellow hover:text-white hover:border-segredo-yellow transition-all duration-200 text-left font-medium active:scale-[0.98]"
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
          {isSending && (
            <div className="flex justify-start">
              <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="flex gap-1.5">
                    <div className="w-2 h-2 bg-segredo-yellow rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-2 h-2 bg-segredo-yellow rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-2 h-2 bg-segredo-yellow rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                  </div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-5 border-t border-gray-100 bg-white rounded-b-xl">
          {currentStep !== 'complete' ? (
            <div className="flex gap-3">
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Escreva sua mensagem..."
                className="flex-1 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-segredo-yellow/20 focus:border-segredo-yellow transition-all text-sm"
                disabled={isSending}
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputValue.trim() || isSending}
                className="w-12 h-12 bg-segredo-yellow text-white rounded-xl hover:bg-segredo-yellow-hover transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center shadow-lg shadow-segredo-yellow/20 active:scale-90"
              >
                <i className="ri-send-plane-2-fill text-xl"></i>
              </button>
            </div>
          ) : (
            <div className="text-center py-2">
              <button
                onClick={resetChat}
                className="text-segredo-yellow hover:text-segredo-yellow-hover text-sm font-bold flex items-center justify-center gap-2 mx-auto hover:underline"
              >
                <i className="ri-refresh-line"></i>
                Iniciar nova conversa
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default ChatWidget;



