import { useEffect } from 'react';
import ServiceContactForm from '../../components/ServiceContactForm';

export default function CilindrosPortaBlindadaPage() {
    useEffect(() => {
        document.title = 'Instalação de Porta Blindada em Lisboa | Chaveiro Serralheiro';
        window.scrollTo(0, 0);
    }, []);

    const faqs = [
        {
            question: "A porta blindada substitui a porta comum?",
            answer: "Sim, a porta blindada substitui integralmente a porta comum de entrada. É a solução mais eficaz para garantir a alta segurança de apartamentos e moradias em Lisboa, funcionando como uma barreira física robusta contra intrusões."
        },
        {
            question: "É possível reparar uma porta blindada?",
            answer: "Sim, somos especialistas em reparação de portas blindadas. Realizamos afinações, substituição de painéis, e troca de fechaduras ou cilindros de alta segurança de diversas marcas (Dierre, Fichet, Gardesa, etc.)."
        },
        {
            question: "A instalação demora muito?",
            answer: "A instalação de uma porta blindada é um processo meticuloso que normalmente demora entre meio dia a um dia completo. A nossa equipa assegura um acabamento perfeito e a limpeza do espaço após a obra."
        },
        {
            question: "Atendem apartamentos em prédios?",
            answer: "Sim, instalamos portas blindadas em apartamentos (prédios com ou sem elevador), moradias e escritórios. Adaptamos a solução à estética do edifício e às exigências de segurança do condomínio."
        },
        {
            question: "O atendimento é rápido?",
            answer: "Sim, garantimos um atendimento rápido para orçamentos e instalações em toda a cidade de Lisboa. Em casos de urgência (porta encravada ou tentativa de assalto), a nossa equipa de piquete intervém de imediato."
        }
    ];

    const benefits = [
        {
            icon: "ri-shield-check-line",
            title: "Alta resistência",
            desc: "Alta resistência contra arrombamentos e intrusões."
        },
        {
            icon: "ri-lock-2-line",
            title: "Fecho multiponto",
            desc: "Sistema de fecho multiponto para máxima segurança."
        },
        {
            icon: "ri-volume-mute-line",
            title: "Isolamento acústico",
            desc: "Maior isolamento acústico e térmico para o seu conforto."
        },
        {
            icon: "ri-home-gear-line",
            title: "Reforço estrutural",
            desc: "Reforço estrutural da entrada do seu imóvel."
        },
        {
            icon: "ri-shield-star-fill",
            title: "Segurança Reforçada",
            desc: "Segurança reforçada para apartamentos e moradias."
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
                                Máxima Segurança para o Seu Imóvel
                            </span>
                            <h1 className="text-4xl lg:text-6xl font-bold leading-tight mb-6 text-segredo-black">
                                Instalação e Manutenção de <br />
                                <span className="text-segredo-yellow">Porta Blindada em </span>
                                <span className="text-segredo-yellow relative inline-block">
                                    Lisboa
                                    <svg className="absolute w-full h-3 -bottom-1 left-0 text-segredo-yellow opacity-30" viewBox="0 0 100 10" preserveAspectRatio="none">
                                        <path d="M0 5 Q 50 10 100 5 L 100 0 Q 50 5 0 0 Z" fill="currentColor" />
                                    </svg>
                                </span>
                            </h1>
                            <p className="text-lg text-gray-600 mb-8 max-w-lg leading-relaxed">
                                Procura instalação de porta blindada em Lisboa ou precisa de manutenção especializada? Trabalhamos com portas de alta segurança para apartamentos, moradias, escritórios e estabelecimentos comerciais em toda a cidade.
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
                                    src="/images/porta_blindada_multilock.webp"
                                    alt="Porta Blindada"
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
                        <span className="text-segredo-yellow font-bold uppercase tracking-widest text-xs mb-2 block">Proteção Garantida</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-segredo-black">Benefícios da porta blindada</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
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
                            "Uma porta blindada bem instalada aumenta significativamente o nível de proteção do imóvel."
                        </p>
                    </div>
                </div>
            </section>

            {/* 3. Detailed Content */}
            <section className="py-24 bg-gray-50">
                <div className="container mx-auto px-6 lg:px-12">
                    <div className="flex flex-col lg:flex-row gap-16 items-start">
                        <div className="lg:w-1/2">
                            <h2 className="text-3xl md:text-4xl font-bold text-segredo-black mb-6">Quando instalar ou intervir numa porta blindada?</h2>
                            <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                                A instalação ou manutenção de porta blindada em Lisboa é recomendada quando:
                            </p>
                            <ul className="space-y-4 mb-6">
                                {[
                                    "Deseja aumentar a segurança da sua casa",
                                    "Mudou recentemente para um novo imóvel",
                                    "Houve tentativa de arrombamento",
                                    "A fechadura da porta blindada apresenta falhas",
                                    "Pretende atualizar o sistema de segurança"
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
                                Se vive em Lisboa e procura reforçar a proteção do seu imóvel, a porta blindada é um investimento em segurança e tranquilidade.
                            </p>

                            <div className="mt-8 p-6 bg-white rounded-xl shadow-sm border border-gray-100">
                                <h3 className="text-xl font-bold text-segredo-black mb-2">Por que escolher o nosso serviço em Lisboa?</h3>
                                <p className="text-gray-600 leading-relaxed mb-4">
                                    Somos especialistas em porta blindada em Lisboa, com experiência em instalação e manutenção de sistemas de segurança.
                                </p>
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {["Técnicos qualificados", "Atendimento rápido", "Serviço profissional", "Soluções adaptadas", "Transparência"].map((tag, i) => (
                                        <span key={i} className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-bold rounded-full uppercase tracking-wide">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                                <p className="text-sm text-gray-500">
                                    Atendemos clientes em Arroios, Benfica, Alvalade, Parque das Nações, Saldanha, Marvila e em toda a cidade de Lisboa.
                                </p>
                            </div>
                        </div>

                        <div className="lg:w-1/2">
                            <div className="bg-white p-8 rounded-3xl shadow-premium border border-gray-100 sticky top-24">
                                <h3 className="text-xl font-bold text-segredo-black mb-6">Como funciona o nosso serviço</h3>
                                <div className="space-y-6">
                                    {[
                                        { step: "01", title: "Avaliação inicial", desc: "Analisamos o tipo de imóvel e necessidade de segurança." },
                                        { step: "02", title: "Deslocação ao local", desc: "Atendemos Benfica, Alvalade, Arroios, Parque das Nações, Lumiar, Olivais, Areeiro, Campo de Ourique e toda Lisboa." },
                                        { step: "03", title: "Instalação ou manutenção", desc: "Realizamos a instalação da porta blindada ou intervenção técnica em fechaduras e mecanismos." },
                                        { step: "04", title: "Ajustes e testes", desc: "Garantimos o correto funcionamento da porta e do sistema de fecho." },
                                        { step: "05", title: "Orientação ao cliente", desc: "Explicamos boas práticas para manter o sistema em perfeito estado." }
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

            {/* 4. Alert Section */}
            <section className="py-20 bg-gray-900 text-white">
                <div className="container mx-auto px-6 lg:px-12 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold mb-6">Quer reforçar a segurança do seu imóvel em Lisboa?</h2>
                    <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
                        Se pretende instalar uma porta blindada ou necessita de manutenção especializada, conte com uma equipa experiente e profissional.
                    </p>
                    <p className="text-segredo-yellow font-bold text-lg uppercase tracking-wide">
                        Não deixe a segurança para depois.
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
                            { name: "Ricardo Gomes", location: "Saldanha", text: "Instalação de porta blindada impecável. Sinto-me muito mais seguro em casa." },
                            { name: "Maria Fonseca", location: "Lisboa", text: "Trabalho muito profissional. A porta é robusta e o acabamento ficou ótimo." },
                            { name: "José Fernandes", location: "Marvila", text: "Substituíram a fechadura da minha porta blindada. Serviço rápido e eficiente." }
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
                        <p className="text-gray-600">Porta Blindada em Lisboa</p>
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
