import { useEffect } from 'react';
import ServiceContactForm from '../../components/ServiceContactForm';

export default function MudancaFechadurasPage() {
    useEffect(() => {
        document.title = 'Troca de Fechaduras em Lisboa | Chaveiro Serralheiro';
        window.scrollTo(0, 0);
    }, []);

    const faqs = [
        {
            question: "Quanto tempo demora a troca de fechadura?",
            answer: "A troca de fechaduras é um serviço rápido e eficiente. Em média, a substituição completa demora entre 30 a 60 minutos, garantindo que a sua casa fica segura no próprio dia."
        },
        {
            question: "Posso escolher o modelo da fechadura?",
            answer: "Sim, dispomos de um vasto catálogo de marcas de segurança (como Dierre, Fichet, Cisa). O nosso técnico aconselha a melhor opção para o seu tipo de porta, seja blindada ou normal, ajustada ao seu orçamento."
        },
        {
            question: "Atendem emergências?",
            answer: "Sim, estamos disponíveis 24 horas por dia para trocas de fechaduras urgentes em toda a Grande Lisboa. Se perdeu as chaves ou foi assaltado, ligue-nos e resolvemos o problema de imediato."
        },
        {
            question: "Trabalham com portas blindadas?",
            answer: "Sim, somos especialistas em portas blindadas. Substituímos cilindros e fechaduras de alta segurança, garantindo que o nível de proteção da sua porta se mantém ou aumenta."
        },
        {
            question: "O serviço inclui novas chaves?",
            answer: "Sim, todas as novas fechaduras e cilindros que instalamos são selados e incluem um conjunto de chaves originais (habitualmente 3 a 5 chaves), garantindo a sua total privacidade e segurança."
        }
    ];

    const benefits = [
        {
            icon: "ri-shield-check-fill",
            title: "Maior segurança",
            desc: "Maior segurança para sua casa ou empresa com fechaduras modernas."
        },
        {
            icon: "ri-flashlight-line",
            title: "Instalação rápida",
            desc: "Instalação rápida e limpa por técnicos especializados."
        },
        {
            icon: "ri-shield-star-line",
            title: "Modelos modernos",
            desc: "Modelos modernos e resistentes para todos os tipos de porta."
        },
        {
            icon: "ri-24-hours-line",
            title: "Atendimento 24h",
            desc: "Atendimento urgente 24h em Lisboa e arredores."
        }
    ];

    return (
        <div className="min-h-screen bg-white font-sans text-gray-900">

            {/* 1. Hero Section - VoltsFlow Style (Image Right) */}
            <section className="relative pt-24 pb-20 lg:pt-28 lg:pb-32 overflow-hidden bg-gray-50">
                <div className="container mx-auto px-6 lg:px-12">
                    <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
                        <div className="lg:w-1/2 z-10">
                            <span className="text-segredo-yellow font-bold uppercase tracking-widest text-xs mb-4 block">
                                Serviço de Emergência
                            </span>
                            <h1 className="text-4xl lg:text-6xl font-bold leading-tight mb-6 text-segredo-black">
                                Troca de Fechaduras <br />
                                <span className="text-segredo-yellow relative inline-block">
                                    em Lisboa
                                    <svg className="absolute w-full h-3 -bottom-1 left-0 text-segredo-yellow opacity-30" viewBox="0 0 100 10" preserveAspectRatio="none">
                                        <path d="M0 5 Q 50 10 100 5 L 100 0 Q 50 5 0 0 Z" fill="currentColor" />
                                    </svg>
                                </span>
                            </h1>
                            <p className="text-lg text-gray-600 mb-8 max-w-lg leading-relaxed">
                                Somos chaveiro em Lisboa com serviço 24 horas, preparados para instalar fechaduras modernas, seguras e adequadas ao seu tipo de porta.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4">
                                <a
                                    href="tel:+351965715768"
                                    className="px-8 py-4 bg-segredo-yellow text-segredo-black font-bold uppercase tracking-widest text-sm hover:bg-segredo-yellow-hover transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 text-center rounded-sm flex items-center justify-center gap-2"
                                >
                                    <i className="ri-phone-fill text-lg"></i>
                                    Pedir Orçamento
                                </a>
                                <a
                                    href="https://wa.me/351965715768"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="px-8 py-4 bg-white border-2 border-gray-100 text-segredo-black font-bold uppercase tracking-widest text-sm hover:border-segredo-yellow hover:text-segredo-yellow transition-all shadow-sm hover:shadow-md hover:-translate-y-1 text-center rounded-sm flex items-center justify-center gap-2"
                                >
                                    <i className="ri-whatsapp-line text-lg"></i>
                                    WhatsApp
                                </a>
                            </div>
                        </div>
                        <div className="lg:w-1/2 relative">
                            <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3]">
                                <img
                                    src="/images/door_handle_image.webp"
                                    alt="Troca de Fechaduras"
                                    className="w-full h-full object-cover object-top transform hover:scale-105 transition-transform duration-700"
                                />

                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 2. Benefits Grid - VoltsFlow Cards */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-6 lg:px-12">
                    <div className="text-center mb-16">
                        <span className="text-segredo-yellow font-bold uppercase tracking-widest text-xs mb-2 block">Nosso Compromisso</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-segredo-black">Benefícios da troca profissional</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {benefits.map((benefit, index) => (
                            <div key={index} className="group bg-white p-8 rounded-2xl shadow-premium hover:shadow-premium-hover transition-all duration-300 border border-gray-50 text-center">
                                <div className="w-16 h-16 bg-segredo-black text-segredo-yellow rounded-2xl flex items-center justify-center text-3xl mb-6 mx-auto group-hover:bg-segredo-yellow group-hover:text-segredo-black transition-colors">
                                    <i className={benefit.icon}></i>
                                </div>
                                <h3 className="text-xl font-bold mb-3 text-segredo-black">{benefit.title}</h3>
                                <p className="text-gray-600 text-sm leading-relaxed">
                                    {benefit.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                    <div className="text-center mt-12">
                        <p className="text-xl text-gray-700 max-w-3xl mx-auto italic">
                            "A escolha da fechadura correta faz toda a diferença na proteção do seu imóvel."
                        </p>
                    </div>
                </div>
            </section>

            {/* 3. Detailed Content */}
            <section className="py-24 bg-gray-50">
                <div className="container mx-auto px-6 lg:px-12">
                    <div className="flex flex-col lg:flex-row gap-16 items-start">
                        <div className="lg:w-1/2">
                            <h2 className="text-3xl md:text-4xl font-bold text-segredo-black mb-6">Quando trocar a fechadura?</h2>
                            <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                                A troca de fechaduras é recomendada em diversas situações para garantir a segurança da sua residência ou comércio.
                            </p>
                            <ul className="space-y-4 mb-6">
                                {[
                                    "Mudança para uma nova casa ou apartamento",
                                    "Perda ou roubo de chaves",
                                    "Tentativa de arrombamento",
                                    "Fechadura antiga ou desgastada",
                                    "Problemas frequentes ao girar a chave",
                                    "Atualização para modelos de maior segurança"
                                ].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3">
                                        <div className="w-6 h-6 rounded-full bg-segredo-yellow/20 flex items-center justify-center text-segredo-yellow font-bold">
                                            <i className="ri-check-line"></i>
                                        </div>
                                        <span className="text-gray-700 font-medium">{item}</span>
                                    </li>
                                ))}
                            </ul>
                            <p className="text-gray-600 text-lg leading-relaxed">
                                Em Lisboa, muitos clientes procuram a troca de fechadura após mudança de residência, para garantir que apenas pessoas autorizadas tenham acesso ao imóvel.
                            </p>

                            <div className="mt-8 p-6 bg-white rounded-xl shadow-sm border border-gray-100">
                                <h3 className="text-xl font-bold text-segredo-black mb-2">Por que nós?</h3>
                                <p className="text-gray-600 leading-relaxed mb-4">
                                    Somos uma empresa local, com experiência na troca de fechaduras em Lisboa para residências, escritórios e condomínios.
                                </p>
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {["Técnicos experientes", "Atendimento em toda Lisboa", "Transparência", "Orientação técnica", "Serviço 24h"].map((tag, i) => (
                                        <span key={i} className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-bold rounded-full uppercase tracking-wide">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                                <p className="text-sm text-gray-500">
                                    Atendemos diariamente clientes em Benfica, Alvalade, Arroios, Parque das Nações, Olivais, Marvila e toda a região de Lisboa.
                                </p>
                            </div>
                        </div>

                        <div className="lg:w-1/2">
                            <div className="bg-white p-8 rounded-3xl shadow-premium border border-gray-100 sticky top-24">
                                <h3 className="text-xl font-bold text-segredo-black mb-6">Como funciona o serviço</h3>
                                <div className="space-y-6">
                                    {[
                                        { step: "01", title: "Contacto inicial", desc: "Explique a situação e o tipo de porta." },
                                        { step: "02", title: "Deslocação rápida", desc: "Atendemos em Benfica, Alvalade, Arroios, Parque das Nações, Lumiar, Areeiro, Campo de Ourique e outras zonas de Lisboa." },
                                        { step: "03", title: "Avaliação técnica", desc: "Verificamos o tipo de fechadura existente e sugerimos a melhor solução." },
                                        { step: "04", title: "Substituição profissional", desc: "Instalamos a nova fechadura com ajuste preciso e funcionamento perfeito." },
                                        { step: "05", title: "Teste e garantia", desc: "Confirmamos o correto funcionamento e entregamos as novas chaves." }
                                    ].map((s, i) => (
                                        <div key={i} className="flex gap-4">
                                            <div className="text-2xl font-bold text-segredo-yellow opacity-50">{s.step}</div>
                                            <div>
                                                <h4 className="font-bold text-segredo-black">{s.title}</h4>
                                                <p className="text-gray-600 text-sm">{s.desc}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 4. Security Appeal Section */}
            <section className="py-20 bg-gray-900 text-white">
                <div className="container mx-auto px-6 lg:px-12 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold mb-6">Precisa reforçar a segurança da sua casa em Lisboa?</h2>
                    <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
                        Se mudou recentemente ou quer aumentar a proteção do seu imóvel, a troca de fechadura é uma medida simples e eficaz.
                    </p>
                    <p className="text-segredo-yellow font-bold text-lg uppercase tracking-wide">
                        Não espere acontecer um problema para agir.
                    </p>
                </div>
            </section>


            {/* Testimonials Section */}
            <section className="py-24 bg-gray-50">
                <div className="container mx-auto px-6 lg:px-12">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-segredo-black mb-4">O que dizem os nossos clientes</h2>
                        <p className="text-gray-600">A opinião de quem confia no nosso trabalho</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { name: "Pedro Costa", location: "Campo de Ourique", text: "Mudei de casa e troquei a fechadura no mesmo dia. Muito eficientes." },
                            { name: "Sofia Sousa", location: "Lisboa", text: "Instalaram uma fechadura de alta segurança. Sinto-me muito mais tranquila." },
                            { name: "Carlos Martins", location: "Arroios", text: "Serviço rápido e preço justo. Explicaram tudo sobre as chaves novas." }
                        ].map((t, i) => (
                            <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                                <div className="flex text-segredo-yellow mb-4">
                                    {[...Array(5)].map((_, i) => (
                                        <i key={i} className="ri-star-fill"></i>
                                    ))}
                                </div>
                                <p className="text-gray-600 mb-6 italic">"{t.text}"</p>
                                <div>
                                    <h4 className="font-bold text-segredo-black">{t.name}</h4>
                                    <span className="text-sm text-gray-500">{t.location}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 5. FAQ Section */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-6 lg:px-12 max-w-4xl">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-segredo-black mb-4">Perguntas Frequentes</h2>
                        <p className="text-gray-600">Troca de Fechaduras em Lisboa</p>
                    </div>

                    <div className="space-y-4">
                        {faqs.map((faq, index) => (
                            <details key={index} className="group bg-gray-50 rounded-xl border border-gray-100 open:border-segredo-yellow transition-all duration-300">
                                <summary className="flex items-center justify-between p-6 cursor-pointer list-none font-bold text-lg text-segredo-black hover:text-segredo-yellow transition-colors">
                                    {faq.question}
                                    <span className="transform group-open:rotate-180 transition-transform duration-300 text-segredo-yellow">
                                        <i className="ri-arrow-down-s-line text-2xl"></i>
                                    </span>
                                </summary>
                                <div className="px-6 pb-6 text-gray-600 leading-relaxed">
                                    {faq.answer}
                                </div>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            {/* 6. CTA Section */}
            {/* 6. Form Section */}
            <ServiceContactForm />


        </div>
    );
}
