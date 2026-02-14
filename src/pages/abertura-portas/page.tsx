import { useEffect } from 'react';
import ServiceContactForm from '../../components/ServiceContactForm';

export default function AberturaPortasPage() {
    useEffect(() => {
        document.title = 'Abertura de Portas 24h | Chaveiro Serralheiro';
        window.scrollTo(0, 0);
    }, []);

    const faqs = [
        {
            question: "A abertura danifica a porta?",
            answer: "Em 97% dos casos, realizamos a abertura de portas em Lisboa utilizando técnicas não destrutivas. Preservamos a integridade da sua porta e fechadura, evitando custos adicionais com reparações."
        },
        {
            question: "Atendem durante a madrugada?",
            answer: "Sim, somos um serviço de abertura de portas 24 horas em Lisboa. Temos piquetes de emergência disponíveis 24/7, incluindo fins de semana e feriados, para garantir que nunca fica trancado fora de casa."
        },
        {
            question: "Quanto tempo demora para chegar?",
            answer: "O nosso tempo médio de chegada é de 20 a 30 minutos em toda a região de Lisboa (Benfica, Alvalade, Expo, etc.). A nossa equipa de piquete está sempre pronta para responder com rapidez à sua urgência."
        },
        {
            question: "Aceitam pagamentos com cartão?",
            answer: "Para sua comodidade, aceitamos diversos métodos de pagamento, incluindo numerário, MBWay e cartões de débito/crédito. Emitimos fatura na hora."
        }
    ];

    const benefits = [
        {
            icon: "ri-time-line",
            title: "Disponível 24 Horas",
            desc: "Equipa de piquete pronta para qualquer emergência, a qualquer hora."
        },
        {
            icon: "ri-riding-line",
            title: "Chegada em 30min",
            desc: "Rapidez no deslocamento para que não fique à espera."
        },
        {
            icon: "ri-door-open-line",
            title: "Abertura Sem Danos",
            desc: "Técnicas especializadas para abrir sem estragar a sua porta."
        },
        {
            icon: "ri-shield-star-line",
            title: "Técnicos Certificados",
            desc: "Profissionais experientes, identificados e de confiança."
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
                                Abertura de Portas <br />
                                <span className="text-segredo-yellow relative inline-block">
                                    em Lisboa
                                    <svg className="absolute w-full h-3 -bottom-1 left-0 text-segredo-yellow opacity-30" viewBox="0 0 100 10" preserveAspectRatio="none">
                                        <path d="M0 5 Q 50 10 100 5 L 100 0 Q 50 5 0 0 Z" fill="currentColor" />
                                    </svg>
                                </span>
                            </h1>
                            <p className="text-lg text-gray-600 mb-8 max-w-lg leading-relaxed">
                                Abertura de Portas em Lisboa 24h – Atendimento Rápido e Seguro. Ficou trancado fora de casa? A nossa equipa atua 24 horas por dia, com deslocação rápida.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4">
                                <a
                                    href="tel:+351965715768"
                                    className="px-8 py-4 bg-segredo-yellow text-segredo-black font-bold uppercase tracking-widest text-sm hover:bg-segredo-yellow-hover transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 text-center rounded-sm flex items-center justify-center gap-2"
                                >
                                    <i className="ri-phone-fill text-lg"></i>
                                    Ligar Agora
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
                                    src="/images/chave_na_porta_horizontal.webp"
                                    alt="Abertura de Portas"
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
                        <span className="text-segredo-yellow font-bold uppercase tracking-widest text-xs mb-2 block">Rapidez</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-segredo-black">Benefícios do nosso serviço</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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
                </div>
            </section>

            {/* 3. Detailed Content */}
            <section className="py-24 bg-gray-50">
                <div className="container mx-auto px-6 lg:px-12">
                    <div className="flex flex-col lg:flex-row gap-16 items-start">
                        <div className="lg:w-1/2">
                            <h2 className="text-3xl md:text-4xl font-bold text-segredo-black mb-6">Quando é necessário o serviço?</h2>
                            <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                                A abertura de portas pode ser necessária em diversas situações do dia a dia. Contar com um serviço profissional evita danos desnecessários.
                            </p>
                            <ul className="space-y-4">
                                {[
                                    "Perda ou roubo de chaves",
                                    "Porta fechada com a chave por dentro",
                                    "Fechadura emperrada ou avariada",
                                    "Chave partida dentro da fechadura",
                                    "Problemas após tentativa de arrombamento"
                                ].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3">
                                        <div className="w-6 h-6 rounded-full bg-segredo-yellow/20 flex items-center justify-center text-segredo-yellow font-bold">
                                            <i className="ri-check-line"></i>
                                        </div>
                                        <span className="text-gray-700 font-medium">{item}</span>
                                    </li>
                                ))}
                            </ul>

                            <div className="mt-8 p-6 bg-white rounded-xl shadow-sm border border-gray-100">
                                <h3 className="text-xl font-bold text-segredo-black mb-2">Por que nós?</h3>
                                <p className="text-gray-600 leading-relaxed mb-4">
                                    Somos uma empresa local. Conhecemos bem a região e conseguimos chegar rapidamente a bairros como Benfica, Alvalade, Arroios, Parque das Nações, Saldanha e Campo de Ourique.
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {["Experiência comprovada", "Atendimento urgente", "Profissionais qualificados", "Cobertura total"].map((tag, i) => (
                                        <span key={i} className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-bold rounded-full uppercase tracking-wide">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>

                        </div>
                        <div className="lg:w-1/2">
                            <div className="bg-white p-8 rounded-3xl shadow-premium border border-gray-100 sticky top-24">
                                <h3 className="text-xl font-bold text-segredo-black mb-6">Como funciona o atendimento</h3>
                                <div className="space-y-6">
                                    {[
                                        { step: "01", title: "Contacto imediato", desc: "Ligue e descreva a situação. Damos uma estimativa inicial." },
                                        { step: "02", title: "Deslocação rápida", desc: "Enviamos um técnico rapidamente para qualquer zona de Lisboa." },
                                        { step: "03", title: "Avaliação no local", desc: "O técnico escolhe a melhor técnica para abertura segura." },
                                        { step: "04", title: "Abertura profissional", desc: "Minimizamos danos. Abrimos sem substituir a fechadura se possível." },
                                        { step: "05", title: "Garantia e orientação", desc: "Orientamos sobre segurança e garantimos a tranquilidade." }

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



            {/* Testimonials Section */}
            <section className="py-24 bg-gray-50">
                <div className="container mx-auto px-6 lg:px-12">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-segredo-black mb-4">O que dizem os nossos clientes</h2>
                        <p className="text-gray-600">A opinião de quem confia no nosso trabalho</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { name: "Maria Silva", location: "Lisboa", text: "Fiquei trancada fora de casa e chegaram em 20 minutos. Serviço impecável!" },
                            { name: "João Santos", location: "Benfica", text: "Profissionais muito competentes. Abriram a porta sem estragar nada." },
                            { name: "Ana Ferreira", location: "Alvalade", text: "Excelente atendimento. Muito rápidos e simpáticos. Recomendo." }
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
                        <p className="text-gray-600">Abertura de Portas em Lisboa</p>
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

            {/* 6. Form Section */}
            <ServiceContactForm />

        </div>
    );
}
