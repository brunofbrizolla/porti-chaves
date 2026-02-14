import { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { blogPosts } from '../../data/blogPosts';
import ServiceContactForm from '../../components/ServiceContactForm';

const Home2 = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);


    // --- Slider Logic ---
    const [currentSlide, setCurrentSlide] = useState(0);
    const [itemsPerView, setItemsPerView] = useState(1);
    const autoPlayRef = useRef<NodeJS.Timeout | null>(null);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 1024) {
                setItemsPerView(3);
            } else if (window.innerWidth >= 768) {
                setItemsPerView(2);
            } else {
                setItemsPerView(1);
            }
        };

        handleResize(); // Initial check
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const totalSlides = Math.ceil(blogPosts.length - (itemsPerView - 1));

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) >= totalSlides ? 0 : prev + 1);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 < 0) ? totalSlides - 1 : prev - 1);
    };

    const goToSlide = (index: number) => {
        setCurrentSlide(index);
    };

    // Auto Play
    useEffect(() => {
        autoPlayRef.current = setInterval(() => {
            nextSlide();
        }, 5000);

        return () => {
            if (autoPlayRef.current) clearInterval(autoPlayRef.current);
        };
    }, [currentSlide, itemsPerView, totalSlides]);

    // --- Content Data from Home 1 ---
    const heroContent = {
        title: <>Chaveiro Serralheiro <br /> <span className="text-segredo-yellow relative">24 Horas<svg className="absolute w-full h-3 -bottom-1 left-0 text-segredo-yellow opacity-30" viewBox="0 0 100 10" preserveAspectRatio="none"><path d="M0 5 Q 50 10 100 5 L 100 0 Q 50 5 0 0 Z" fill="currentColor" /></svg></span></>,
        subtitle: "Serviço de abertura de portas e mudança de fechaduras 24h. Segurança e rapidez onde você precisa.",
        description: "Especialistas em chaves, fechaduras e sistemas de segurança em Lisboa. Chegamos em 30 minutos.",
        ctaPreferred: "Ligar Agora",
        ctaSecondary: "Nossos Serviços"
    };

    const services = [
        {
            id: 1,
            title: 'Abertura de Portas',
            description: 'Serviço de urgência 24h para abertura de portas trancadas ou batidas, sem danificar a porta.',
            link: '/abertura-portas',
            icon: 'ri-door-lock-line',
            image: '/images/chave_na_porta_horizontal.webp'
        },
        {
            id: 2,
            title: 'Troca de Fechaduras',
            description: 'Instalação de fechaduras de todas as marcas. Aumente a segurança com cilindros anti-gazua.',
            link: '/mudanca-fechaduras',
            icon: 'ri-lock-password-line',
            image: '/images/door_handle_image.webp'
        },
        {
            id: 3,
            title: 'Reparação de Fechaduras',
            description: 'Conserto especializado de fechaduras encravadas ou danificadas. Recuperamos a funcionalidade.',
            link: '/reparacao-fechaduras',
            icon: 'ri-tools-line',
            image: '/images/reparacao_fechadura.webp'
        },
        {
            id: 4,
            title: 'Instalação Mola',
            description: 'Instalação e manutenção de molas hidráulicas para portas de condomínios e lojas.',
            link: '/instalacao-mola',
            icon: 'ri-door-open-line',
            image: '/images/instalacao_mola_aerea_chao.webp'
        },
        {
            id: 5,
            title: 'Trinco Elétrico',
            description: 'Instalação e reparação de trincos elétricos para portões e portas. Abertura remota.',
            link: '/trinco-eletricos',
            icon: 'ri-flashlight-line',
            image: '/images/trinco_eletrico.webp'
        },
        {
            id: 6,
            title: 'Porta Blindada',
            description: 'Instalação e reparação de portas blindadas. Segurança máxima para sua residência ou empresa.',
            link: '/cilindros-porta-blindada',
            icon: 'ri-shield-keyhole-line',
            image: '/images/porta_blindada_multilock.webp'
        }
    ];

    const whyUs = [
        {
            icon: 'ri-time-line',
            title: 'Disponibilidade 24h',
            description: 'Estamos disponíveis a qualquer hora do dia ou da noite para resolver a sua emergência.'
        },
        {
            icon: 'ri-shield-check-line',
            title: 'Segurança Garantida',
            description: 'Técnicos certificados e equipamentos de alta qualidade para garantir a segurança da sua casa.'
        },
        {
            icon: 'ri-map-pin-user-line',
            title: 'Chegada Rápida',
            description: 'Equipas móveis em Lisboa, Cascais, Sintra e Margem Sul para uma resposta rápida.'
        }
    ];

    const testimonials = [
        {
            name: 'Carlos Mendes',
            location: 'Lisboa',
            rating: 5,
            text: 'Fiquei trancado fora de casa à meia-noite e o técnico chegou em 20 minutos. Serviço impecável e muito rápido!',
            date: 'Há 1 semana'
        },
        {
            name: 'Ana Sofia',
            location: 'Cascais',
            rating: 5,
            text: 'Mudei a fechadura da minha loja e senti-me muito mais segura com a recomendação que me deram. Recomendo!',
            date: 'Há 1 mês'
        },
        {
            name: 'Pedro Ferreira',
            location: 'Almada',
            rating: 5,
            text: 'Profissionais de confiança. Abriram o meu cofre que tinha avariado sem estragar nada. Muito obrigado.',
            date: 'Há 3 semanas'
        }
    ];

    return (
        <div className="min-h-screen bg-white font-sans text-gray-900">
            {/* 1. Hero Section - VoltsFlow Layout / Home 1 Content */}
            <section className="relative pt-24 pb-20 lg:pt-28 lg:pb-32 overflow-hidden">
                <div className="container mx-auto px-6 lg:px-12">
                    <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
                        <div className="lg:w-1/2 z-10">

                            <h1 className="text-3xl md:text-5xl lg:text-7xl font-bold leading-tight mb-6 md:mb-8 text-segredo-black">
                                {heroContent.title}
                            </h1>
                            <p className="text-base md:text-lg text-gray-600 mb-8 md:mb-10 max-w-lg leading-relaxed">
                                {heroContent.subtitle}
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4">
                                <a href="tel:+351965715768" className="px-6 py-3 md:px-8 md:py-4 bg-segredo-yellow text-segredo-black font-bold uppercase tracking-widest text-xs md:text-sm hover:bg-segredo-yellow-hover transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 text-center rounded-sm flex items-center justify-center gap-2">
                                    <i className="ri-phone-fill text-lg"></i>
                                    {heroContent.ctaPreferred}
                                </a>
                                <Link to="/servicos" className="px-6 py-3 md:px-8 md:py-4 bg-white border-2 border-gray-100 text-segredo-black font-bold uppercase tracking-widest text-xs md:text-sm hover:border-segredo-yellow hover:text-segredo-yellow transition-all shadow-sm hover:shadow-md hover:-translate-y-1 text-center rounded-sm">
                                    {heroContent.ctaSecondary}
                                </Link>
                            </div>
                        </div>
                        <div className="lg:w-1/2 relative">
                            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                                <img
                                    src="/images/chave_na_porta_horizontal.webp"
                                    alt="Serralheiro Profissional"
                                    className="w-full h-full object-cover object-top transform hover:scale-105 transition-transform duration-700"
                                    loading="eager"
                                />
                                <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-segredo-yellow rounded-full blur-3xl opacity-30"></div>

                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 2. Services Section - CLONED VoltsFlow Design */}
            <section className="py-24 bg-[#F4F7F6]">
                <div className="container mx-auto px-6 lg:px-12">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                        <div className="max-w-2xl">
                            <span className="text-segredo-yellow font-bold uppercase tracking-widest text-xs mb-2 block">O que fazemos</span>
                            <h2 className="text-4xl font-bold text-segredo-black">Nossos Serviços</h2>
                        </div>
                        <Link to="/servicos" className="text-segredo-black font-bold uppercase tracking-widest text-xs border-b-2 border-segredo-yellow pb-1 hover:text-segredo-yellow transition-colors">
                            Ver todos os serviços
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {services.map((service) => (
                            <Link key={service.id} to={service.link} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
                                {/* Image Container */}
                                <div className="h-64 relative overflow-hidden">
                                    <img
                                        src={service.image}
                                        alt={service.title}
                                        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors"></div>
                                </div>

                                {/* Content Container with Floating Icon */}
                                <div className="relative px-8 pb-10 pt-12">
                                    {/* Floating Icon Box - Black Background, White Icon */}
                                    <div className="absolute -top-10 left-8 w-20 h-20 bg-segredo-black rounded-lg flex items-center justify-center border-4 border-white shadow-lg group-hover:bg-segredo-yellow transition-colors duration-300">
                                        <i className={`${service.icon} text-3xl text-white group-hover:text-segredo-black transition-colors`}></i>
                                    </div>

                                    <h3 className="text-2xl font-bold mb-3 text-segredo-black group-hover:text-segredo-yellow transition-colors">{service.title}</h3>
                                    <p className="text-gray-600 mb-6 leading-relaxed line-clamp-3">
                                        {service.description}
                                    </p>

                                    <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-segredo-black border-b-2 border-transparent group-hover:border-segredo-yellow pb-1 transition-all">
                                        Saber Mais <i className="ri-arrow-right-line"></i>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* 3. Why Us / Stats Section */}
            <section className="py-24 bg-segredo-black text-white relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                    <div className="absolute right-0 top-0 w-96 h-96 bg-segredo-yellow/30 rounded-full blur-[100px]"></div>
                    <div className="absolute left-0 bottom-0 w-96 h-96 bg-blue-500/20 rounded-full blur-[100px]"></div>
                </div>

                <div className="container mx-auto px-6 lg:px-12 relative z-10">
                    <div className="text-center mb-16 max-w-3xl mx-auto">
                        <span className="text-segredo-yellow font-bold uppercase tracking-widest text-xs mb-4 block">Por que escolher o Chaveiro Serralheiro?</span>
                        <h2 className="text-4xl lg:text-5xl font-bold mb-6">Compromisso com sua Segurança</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
                        {whyUs.map((feature, index) => (
                            <div key={index} className="text-center group p-8 rounded-3xl transition-colors duration-500 hover:bg-white/5 border border-transparent hover:border-white/10">
                                <div className="w-20 h-20 flex items-center justify-center bg-gray-800/50 rounded-full mx-auto mb-8 group-hover:bg-segredo-yellow transition-colors duration-500 border border-white/10 group-hover:border-transparent">
                                    <i className={`${feature.icon} text-4xl text-segredo-yellow group-hover:text-white transition-colors duration-500`}></i>
                                </div>
                                <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                                <p className="text-gray-400 leading-relaxed max-w-xs mx-auto">
                                    {feature.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 4. Blog Section (New in Home 2) - Slider Implementation */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-6 lg:px-12">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                        <div className="max-w-2xl">
                            <span className="text-segredo-yellow font-bold uppercase tracking-widest text-xs mb-2 block">Dicas e Novidades</span>
                            <h2 className="text-4xl font-bold text-segredo-black">Nosso Blog</h2>
                        </div>
                        <Link to="/blog" className="text-segredo-black font-bold uppercase tracking-widest text-xs border-b-2 border-segredo-yellow pb-1 hover:text-segredo-yellow transition-colors">
                            Ler todos os artigos
                        </Link>
                    </div>

                    <div className="relative group px-0 sm:px-4">
                        <div className="overflow-hidden">
                            <div
                                className="flex transition-transform duration-500 ease-in-out"
                                style={{ transform: `translateX(-${currentSlide * (100 / itemsPerView)}%)` }}
                            >
                                {blogPosts.map((post) => (
                                    <div key={post.id} style={{ width: `${100 / itemsPerView}%` }} className="flex-shrink-0 px-2 sm:px-4">
                                        <Link to={`/blog/${post.slug}`} className="group/card flex flex-col h-full rounded-2xl overflow-hidden hover:shadow-premium transition-all">
                                            <div className="h-64 overflow-hidden relative">
                                                <img
                                                    src={post.image}
                                                    alt={post.title}
                                                    className="w-full h-full object-cover transform group-hover/card:scale-105 transition-transform duration-700"
                                                />
                                                <div className="absolute top-4 left-4">
                                                    <span className="bg-white/90 backdrop-blur-md text-segredo-black px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded-sm shadow-sm">
                                                        {post.category}
                                                    </span>
                                                </div>
                                            </div>
                                            <div className="p-8 bg-gray-50 flex flex-col flex-grow border border-gray-100 border-t-0 rounded-b-2xl">
                                                <span className="text-xs text-gray-500 mb-3 block">{post.date}</span>
                                                <h3 className="text-xl font-bold text-segredo-black mb-3 leading-tight group-hover/card:text-segredo-yellow transition-colors line-clamp-2">
                                                    {post.title}
                                                </h3>
                                                <p className="text-gray-600 text-sm line-clamp-3 mb-6 flex-grow">
                                                    {post.excerpt}
                                                </p>
                                                <div className="mt-auto flex items-center text-segredo-black text-xs font-bold uppercase tracking-widest group-hover/card:gap-2 transition-all">
                                                    Ler Mais <i className="ri-arrow-right-line ml-1 text-lg text-segredo-yellow"></i>
                                                </div>
                                            </div>
                                        </Link>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Navigation Buttons */}
                        <button
                            onClick={prevSlide}
                            className="absolute top-1/2 -left-4 sm:-left-8 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-segredo-black hover:text-segredo-yellow hover:scale-110 transition-all z-10 opacity-0 group-hover:opacity-100 border border-gray-100"
                            aria-label="Anterior"
                        >
                            <i className="ri-arrow-left-line text-xl"></i>
                        </button>
                        <button
                            onClick={nextSlide}
                            className="absolute top-1/2 -right-4 sm:-right-8 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-segredo-black hover:text-segredo-yellow hover:scale-110 transition-all z-10 opacity-0 group-hover:opacity-100 border border-gray-100"
                            aria-label="Próximo"
                        >
                            <i className="ri-arrow-right-line text-xl"></i>
                        </button>
                    </div>

                    {/* Dots Pagination */}
                    <div className="flex justify-center mt-8 gap-2">
                        {Array.from({ length: Math.ceil(blogPosts.length - (itemsPerView - 1)) }).map((_, index) => (
                            <button
                                key={index}
                                onClick={() => goToSlide(index)}
                                className={`w-2 h-2 rounded-full transition-all duration-300 ${currentSlide === index ? 'bg-segredo-yellow w-8' : 'bg-gray-300 hover:bg-gray-400'}`}
                                aria-label={`Ir para slide ${index + 1}`}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* 5. Testimonials Section - VoltsFlow Style */}
            <section className="py-24 bg-gray-50 border-t border-gray-200">
                <div className="container mx-auto px-6 lg:px-12">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <span className="text-segredo-yellow font-bold uppercase tracking-widest text-xs mb-2 block">Depoimentos</span>
                        <h2 className="text-4xl font-bold text-segredo-black mb-4">O que dizem nossos clientes</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {testimonials.map((t, i) => (
                            <div key={i} className="bg-white p-8 rounded-2xl shadow-premium border border-gray-100">
                                <div className="flex text-segredo-yellow mb-4">
                                    {[...Array(t.rating)].map((_, index) => <i key={index} className="ri-star-fill"></i>)}
                                </div>
                                <p className="text-gray-700 italic mb-6 leading-relaxed">"{t.text}"</p>
                                <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50">
                                    <div>
                                        <p className="font-bold text-segredo-black text-sm">{t.name}</p>
                                        <p className="text-xs text-gray-500 uppercase tracking-wide">{t.location}</p>
                                    </div>
                                    <span className="text-xs text-gray-400">{t.date}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 6. Form Section */}
            <ServiceContactForm />

            {/* 7. CTA Section */}
            <section className="py-20 bg-segredo-yellow relative overflow-hidden">
                <div className="absolute inset-0 bg-black/5 pattern-grid-lg"></div>
                <div className="container mx-auto px-6 lg:px-12 relative z-10 text-center">
                    <h2 className="text-4xl lg:text-5xl font-bold text-segredo-black mb-6">Precisa de um Chaveiro Urgente?</h2>
                    <p className="text-segredo-black/80 text-xl mb-10 max-w-2xl mx-auto">
                        Fale connosco hoje mesmo. Estamos prontos para ajudar 24h por dia.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <a
                            href="https://wa.me/351965715768?text=Olá,%20preciso%20de%20ajuda%20urgente"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-10 py-5 bg-[#25D366] text-white font-bold uppercase tracking-widest text-sm hover:bg-[#128C7E] transition-all shadow-xl hover:-translate-y-1 rounded-sm flex items-center justify-center gap-2"
                        >
                            <i className="ri-whatsapp-line text-xl"></i>
                            WhatsApp
                        </a>
                        <Link
                            to="/contato"
                            className="px-10 py-5 bg-segredo-black text-white font-bold uppercase tracking-widest text-sm hover:bg-gray-800 transition-all rounded-sm flex items-center justify-center gap-2"
                        >
                            <i className="ri-mail-send-line text-xl"></i>
                            Pedir Orçamento
                        </Link>
                    </div>
                </div>
            </section>


        </div>
    );
};

export default Home2;
