import { useState, useEffect } from 'react';
import ServiceContactForm from '../../components/ServiceContactForm';
import { Link } from 'react-router-dom';
import { blogPosts } from '../../data/blogPosts';

export default function HomePage() {
  const [currentBlogIndex, setCurrentBlogIndex] = useState(0);

  const nextBlogSlide = () => {
    setCurrentBlogIndex((prev) => (prev + 3) % blogPosts.length);
  };

  const prevBlogSlide = () => {
    setCurrentBlogIndex((prev) => (prev - 3 + blogPosts.length) % blogPosts.length);
  };

  const visibleBlogPosts = () => {
    const posts = [];
    for (let i = 0; i < 3; i++) {
      posts.push(blogPosts[(currentBlogIndex + i) % blogPosts.length]);
    }
    return posts;
  };

  // Auto-slide for Blog
  useEffect(() => {
    document.title = 'PORTICHAVES - Serviços 24h em Portimão';
    const interval = setInterval(() => {
      nextBlogSlide();
    }, 6000);
    return () => clearInterval(interval);
  }, []);




  const services = [
    {
      id: 1,
      title: 'Abertura de Portas',
      description: 'Serviço de urgência 24h para abertura de portas trancadas ou batidas, sem danificar a porta ou a fechadura sempre que possível.',
      image: '/images/abertura-portas.jpg',
      benefits: [
        'Atendimento 24 horas/dia',
        'Chegada em 30 minutos',
        'Abertura sem danos',
        'Técnicos certificados'
      ],
      features: [
        'Portas blindadas',
        'Portas de madeira',
        'Portas de alumínio',
        'Portões automáticos'
      ],
      link: '/abertura-portas',
      icon: 'ri-key-2-line'
    },
    {
      id: 2,
      title: 'Troca de Fechaduras',
      description: 'Substituição e instalação de fechaduras de todas as marcas. Aumente a segurança com cilindros anti-gazua e anti-furo.',
      image: '/images/mudanca-fechaduras.jpg',
      benefits: [
        'Maior segurança',
        'Cilindros de alta segurança',
        'Todas as marcas',
        'Garantia de instalação'
      ],
      features: [
        'Fechaduras multiponto',
        'Cilindros europeus',
        'Fechaduras elétricas',
        'Fechaduras inteligentes'
      ],
      link: '/mudanca-fechaduras',
      icon: 'ri-lock-password-line'
    },
    {
      id: 3,
      title: 'Reparação de Fechaduras',
      description: 'Conserto especializado de fechaduras encravadas ou danificadas. Recuperamos a funcionalidade da sua fechadura.',
      image: '/images/reparacao-fechaduras.jpg',
      benefits: [
        'Economia de custos',
        'Rapidez na reparação',
        'Manutenção preventiva',
        'Ajuste e lubrificação'
      ],
      features: [
        'Desencravamento',
        'Substituição de molas',
        'Afinação de trincos',
        'Reparação de canhões'
      ],
      link: '/reparacao-fechaduras',
      icon: 'ri-tools-line'
    },
    {
      id: 4,
      title: 'Instalação Mola Aérea e Chão',
      description: 'Instalação e manutenção de molas hidráulicas para portas de condomínios e lojas.',
      image: '/images/mola-porta.jpg',
      benefits: [
        'Controlo de fecho',
        'Maior durabilidade da porta',
        'Segurança no acesso',
        'Ideal para tráfego intenso'
      ],
      features: [
        'Molas aéreas',
        'Molas de pavimento',
        'Ajuste de força',
        'Retenção de abertura'
      ],
      link: '/instalacao-mola',
      icon: 'ri-door-open-line'
    },
    {
      id: 5,
      title: 'Programação de Comandos',
      description: 'Duplicação de comandos de garagem e chaves automóvel. Soluções rápidas e compatíveis com a maioria das marcas.',
      image: '/images/programacao-comandos.webp',
      benefits: [
        'Cópias na hora',
        'Chaves com chip',
        'Comandos garagem',
        'Preço económico'
      ],
      features: [
        'Programação automóvel',
        'Comandos portão',
        'Substituição pilhas',
        'Reparação carcaças'
      ],
      link: '/programacao-comandos',
      icon: 'ri-remote-control-2-line'
    },
    {
      id: 6,
      title: 'Cilindros para Porta Blindada',
      description: 'Instalação de cilindros de alta segurança para portas blindadas. Proteção contra gazuas e berbequins.',
      image: '/images/cilindro-porta-blindada.jpg',
      benefits: [
        'Máxima proteção',
        'Chaves patenteadas',
        'Cartão de propriedade',
        'Resistência extrema'
      ],
      features: [
        'Anti-bumping',
        'Anti-furo',
        'Anti-extração',
        'Anti-quebra'
      ],
      link: '/cilindros-porta-blindada',
      icon: 'ri-shield-keyhole-line'
    }
  ];



  const testimonials = [
    {
      name: 'Carlos Mendes',
      location: 'Portimão',
      rating: 5,
      text: 'Fiquei trancado fora de casa à meia-noite e o técnico chegou em 20 minutos. Serviço impecável e muito rápido!',
      date: 'Há 1 semana'
    },
    {
      name: 'Ana Sofia',
      location: 'Alvor',
      rating: 5,
      text: 'Mudei a fechadura da minha loja e senti-me muito mais segura com a recomendação que me deram. Recomendo!',
      date: 'Há 1 mês'
    },
    {
      name: 'Pedro Ferreira',
      location: 'Mexilhoeira Grande',
      rating: 5,
      text: 'Profissionais de confiança. Abriram o meu cofre que tinha avariado sem estragar nada. Muito obrigado.',
      date: 'Há 3 semanas'
    }
  ];





  return (
    <div className="min-h-screen">
      {/* Hero Section with Carousel */}
      {/* Hero Section - Split Layout */}
      <section className="relative py-12 lg:py-20 bg-white overflow-hidden">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            {/* Text Content */}
            <div className="flex-1 text-left z-10">
              <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold text-[#0F172A] leading-[1.1] mb-6">
                PORTICHAVES
              </h1>
              <div className="relative inline-block mb-8">
                <span className="text-5xl sm:text-6xl md:text-7xl font-bold text-segredo-yellow relative z-10">
                  24 Horas
                </span>
                <svg className="absolute w-full h-4 -bottom-2 left-0 text-segredo-yellow opacity-40" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 50 10 100 5 L 100 0 Q 50 5 0 0 Z" fill="currentColor" />
                </svg>
              </div>
              <p className="text-lg sm:text-xl text-gray-600 mb-10 max-w-lg leading-relaxed font-light">
                Serviço de abertura de portas e mudança de fechaduras 24h. Segurança e rapidez onde precisa.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="tel:+351966054800"
                  className="px-10 py-5 bg-segredo-yellow text-segredo-black rounded-lg font-bold text-lg hover:bg-segredo-yellow-hover transition-all flex items-center justify-center gap-3 shadow-lg active:scale-95"
                >
                  <i className="ri-phone-fill text-2xl"></i>
                  LIGAR AGORA
                </a>
                <a
                  href="#servicos"
                  className="px-10 py-5 bg-white text-[#0F172A] border-2 border-gray-200 rounded-lg font-bold text-lg hover:border-segredo-yellow hover:text-segredo-yellow transition-all flex items-center justify-center gap-3 shadow-sm active:scale-95"
                >
                  NOSSOS SERVIÇOS
                </a>
              </div>
            </div>

            {/* Hero Image */}
            <div className="flex-1 w-full relative">
              <div className="relative rounded-[50px] overflow-hidden shadow-2xl transform rotate-1 hover:rotate-0 transition-all duration-700">
                <img
                  src="/images/chave_na_porta_horizontal.webp"
                  alt="PORTICHAVES 24 Horas"
                  className="w-full h-[500px] object-cover"
                />
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent"></div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -z-10 top-10 -right-10 w-64 h-64 bg-segredo-yellow/10 rounded-full blur-3xl animate-pulse"></div>
              <div className="absolute -z-10 -bottom-10 -left-10 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicos" className="py-32 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="text-center mb-20">
            <span className="text-segredo-yellow font-medium tracking-widest-premium text-sm uppercase mb-4 block">O que fazemos</span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-[#0F172A] mb-8 tracking-tight">Os Nossos Serviços</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed font-light">
              Soluções completas em abertura de portas, cofres e sistemas de segurança. Qualidade, rapidez e confiança.
            </p>
          </div>

          <div className="space-y-32">
            {services.map((service, index) => (
              <div key={service.id} className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-16 lg:gap-24 items-center`}>
                <div className="flex-1 w-full">
                  <div className="relative group overflow-hidden rounded-3xl shadow-premium hover:shadow-premium-hover transition-all duration-700">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-[400px] object-cover transform transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500"></div>
                  </div>
                </div>
                <div className="flex-1 w-full">
                  <span className="text-segredo-yellow font-bold tracking-widest uppercase text-xs mb-2 block">Serviço Especializado</span>
                  <h3 className="text-4xl font-serif text-[#0F172A] mb-6">{service.title}</h3>
                  <p className="text-lg text-gray-600 mb-8 leading-relaxed font-light">{service.description}</p>

                  <div className="mb-8 p-8 bg-gray-50 rounded-2xl border-l-4 border-segredo-yellow">
                    <h4 className="text-lg font-bold text-[#0F172A] mb-4 uppercase tracking-wide">Benefícios</h4>
                    <ul className="space-y-3">
                      {service.benefits.map((benefit, i) => (
                        <li key={i} className="flex items-center gap-3">
                          <i className="ri-check-line text-segredo-yellow text-xl"></i>
                          <span className="text-gray-700 text-base">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link
                      to={service.link}
                      className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-segredo-yellow text-white rounded-full font-bold uppercase tracking-widest text-xs hover:bg-segredo-yellow-hover transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
                    >
                      <i className="ri-add-line text-lg"></i>
                      Ver Detalhes
                    </Link>
                    <Link
                      to="/contato"
                      className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white border border-gray-200 text-[#0F172A] rounded-full font-bold uppercase tracking-widest text-xs hover:bg-gray-50 hover:border-segredo-yellow hover:text-segredo-yellow transition-all shadow-sm hover:shadow-md"
                    >
                      <i className="ri-mail-send-line text-lg"></i>
                      Pedir Orçamento
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>



      {/* Why Choose Section */}
      <section className="py-32 bg-[#1A1A1A] text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-segredo-yellow/5"></div>
        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-5xl font-serif mb-6 tracking-tight">Por que escolher a PORTICHAVES?</h2>
            <p className="text-xl text-gray-400 font-light max-w-2xl mx-auto">Compromisso com a sua segurança, rapidez e qualidade técnica.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-6xl mx-auto">
            <div className="text-center group p-8 rounded-3xl transition-colors duration-500 hover:bg-white/5">
              <div className="w-20 h-20 flex items-center justify-center bg-gray-800/50 rounded-full mx-auto mb-8 group-hover:bg-segredo-yellow transition-colors duration-500 border border-white/10 group-hover:border-transparent">
                <i className="ri-time-line text-4xl text-segredo-yellow group-hover:text-white transition-colors duration-500"></i>
              </div>
              <h3 className="text-2xl font-serif mb-4">Disponibilidade 24h</h3>
              <p className="text-gray-400 leading-relaxed font-light">Estamos disponíveis a qualquer hora do dia ou da noite para resolver a sua emergência.</p>
            </div>
            <div className="text-center group p-8 rounded-3xl transition-colors duration-500 hover:bg-white/5">
              <div className="w-20 h-20 flex items-center justify-center bg-gray-800/50 rounded-full mx-auto mb-8 group-hover:bg-segredo-yellow transition-colors duration-500 border border-white/10 group-hover:border-transparent">
                <i className="ri-shield-check-line text-4xl text-segredo-yellow group-hover:text-white transition-colors duration-500"></i>
              </div>
              <h3 className="text-2xl font-serif mb-4">Segurança Garantida</h3>
              <p className="text-gray-400 leading-relaxed font-light">Técnicos certificados e equipamentos de alta qualidade para garantir a segurança da sua casa.</p>
            </div>
            <div className="text-center group p-8 rounded-3xl transition-colors duration-500 hover:bg-white/5">
              <div className="w-20 h-20 flex items-center justify-center bg-gray-800/50 rounded-full mx-auto mb-8 group-hover:bg-segredo-yellow transition-colors duration-500 border border-white/10 group-hover:border-transparent">
                <i className="ri-map-pin-user-line text-4xl text-segredo-yellow group-hover:text-white transition-colors duration-500"></i>
              </div>
              <h3 className="text-2xl font-serif mb-4">Chegada Rápida</h3>
              <p className="text-gray-400 leading-relaxed font-light">Equipas móveis em Portimão, Alvor, Praia da Rocha e arredores para uma resposta rápida.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-32 bg-gray-50">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-serif text-[#0F172A] mb-6">O que dizem os nossos clientes</h2>
            <p className="text-xl text-gray-600 font-light">A satisfação dos nossos clientes é a nossa melhor publicidade</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white rounded-3xl p-10 shadow-premium hover:shadow-premium-hover transition-all duration-500 border border-gray-100">
                <div className="flex items-center gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <i key={i} className="ri-star-fill text-[#E5B757] text-lg"></i>
                  ))}
                </div>
                <p className="text-gray-700 mb-8 leading-relaxed font-serif text-lg italic opacity-90">"{testimonial.text}"</p>
                <div className="flex items-center justify-between border-t border-gray-100 pt-6">
                  <div>
                    <p className="font-bold text-[#0F172A] mb-1">{testimonial.name}</p>
                    <p className="text-sm text-segredo-yellow font-medium tracking-wide uppercase text-xs">{testimonial.location}</p>
                  </div>
                  <p className="text-xs text-gray-400 font-light">{testimonial.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Preview Section */}
      <section className="py-20 bg-white border-t border-gray-100 relative overflow-hidden">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex flex-col items-center mb-12 gap-6">
            <div className="text-center">
              <span className="text-segredo-yellow font-bold tracking-widest text-xs uppercase mb-2 block">Novidades & Dicas</span>
              <h2 className="text-3xl md:text-4xl font-serif text-[#0F172A] tracking-tight">Conheça nosso Blog</h2>
            </div>

            <div className="flex gap-2">
              <button
                onClick={prevBlogSlide}
                className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-segredo-yellow hover:text-white hover:border-segredo-yellow transition-all"
              >
                <i className="ri-arrow-left-line"></i>
              </button>
              <button
                onClick={nextBlogSlide}
                className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-segredo-yellow hover:text-white hover:border-segredo-yellow transition-all"
              >
                <i className="ri-arrow-right-line"></i>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {visibleBlogPosts().map((post, index) => (
              <Link
                key={`${post.id}-${index}`}
                to={`/blog/${post.slug}`}
                className="group relative bg-gray-50 rounded-3xl overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col h-full"
              >
                <div className="h-48 overflow-hidden relative">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="bg-white/90 backdrop-blur-sm text-segredo-yellow px-2 py-1 text-[10px] font-bold uppercase tracking-wider rounded-sm shadow-sm">
                      {post.category}
                    </span>
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <span className="text-xs text-gray-400 mb-2 block">{post.date} • {post.readTime}</span>
                  <h3 className="font-serif text-lg text-gray-800 font-bold leading-snug mb-3 group-hover:text-segredo-yellow transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-sm text-gray-500 line-clamp-2 mb-4 font-light flex-grow">
                    {post.excerpt}
                  </p>
                  <div className="mt-auto pt-4 border-t border-gray-100 flex items-center text-segredo-yellow text-xs font-bold uppercase tracking-wider group-hover:gap-2 transition-all">
                    Ler Artigo <i className="ri-arrow-right-line ml-1"></i>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      {/* CTA Section */}
      <section id="fale-agora-section" className="py-24 bg-gray-50 text-center relative overflow-hidden">
        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <div className="max-w-3xl mx-auto mb-12">
            <h2 className="text-4xl md:text-5xl font-serif text-[#0F172A] mb-6 tracking-tight">Solicite um Orçamento Gratuito</h2>
            <p className="text-xl text-gray-600 font-light leading-relaxed">
              Preencha o formulário abaixo e entraremos em contacto brevemente.
            </p>
          </div>
          <ServiceContactForm compact={true} />
        </div>
      </section>
    </div>
  );
}

