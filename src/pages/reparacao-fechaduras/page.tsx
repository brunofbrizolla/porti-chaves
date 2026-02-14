import { useEffect } from 'react';
import ServiceContactForm from '../../components/ServiceContactForm';

export default function ReparacaoFechadurasPage() {
    useEffect(() => {
        document.title = 'Reparação de Fechaduras em Lisboa | Chaveiro Serralheiro';
        window.scrollTo(0, 0);
    }, []);

    const faqs = [
        {
            question: "Vale mais a pena reparar ou trocar?",
            answer: "A reparação é frequentemente a opção mais económica e rápida. Os nossos técnicos em Lisboa avaliam o desgaste da fechadura no local e recomendam honestamente se a reparação garante a segurança ou se a substituição é mais vantajosa a longo prazo."
        },
        {
            question: "Quanto tempo demora a reparação?",
            answer: "A maioria das reparações de fechaduras é concluída em menos de uma hora. A nossa equipa móvel transporta as peças e ferramentas necessárias para resolver o problema numa única visita."
        },
        {
            question: "Atendem emergências?",
            answer: "Sim, o nosso serviço de reparação de fechaduras funciona 24 horas por dia em toda a região de Lisboa. Sabemos que uma fechadura avariada não pode esperar, por isso temos piquetes prontos a intervir."
        },
        {
            question: "Trabalham com todos os tipos de fechadura?",
            answer: "Sim, reparamos todos os tipos de fechaduras: desde portas interiores e trincos elétricos até fechaduras multiponto de alta segurança em portas blindadas de apartamentos e lojas."
        },
        {
            question: "O serviço tem garantia?",
            answer: "Sim, todas as nossas reparações têm garantia. Se o problema persistir ou surgir qualquer anomalia relacionada com o serviço prestado, a nossa equipa volta ao local para retificar sem custos adicionais."
        }
    ];

    const benefits = [
        {
            icon: "ri-money-euro-circle-line",
            title: "Solução económica",
            desc: "Solução mais económica que a substituição."
        },
        {
            icon: "ri-run-line",
            title: "Atendimento rápido",
            desc: "Atendimento rápido em Lisboa por técnicos especializados."
        },
        {
            icon: "ri-24-hours-line",
            title: "Disponível 24h",
            desc: "Serviço disponível 24h para emergências."
        },
        {
            icon: "ri-shield-check-line",
            title: "Maior durabilidade",
            desc: "Maior durabilidade da fechadura após reparação."
        },
    ];

    return (
        <div className="min-h-screen bg-white font-sans text-gray-900">

            {/* 1. Hero Section - VoltsFlow Style (Image Right) */}
            <section className="relative pt-24 pb-20 lg:pt-28 lg:pb-32 overflow-hidden bg-gray-50">
                <div className="container mx-auto px-6 lg:px-12">
                    <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
                        <div className="lg:w-1/2 z-10">
                            <span className="text-segredo-yellow font-bold uppercase tracking-widest text-xs mb-4 block">
                                Solução Rápida e Profissional
                            </span>
                            <h1 className="text-4xl lg:text-6xl font-bold leading-tight mb-6 text-segredo-black">
                                Reparação de Fechaduras <br />
                                <span className="text-segredo-yellow relative inline-block">
                                    em Lisboa 24h
                                    <svg className="absolute w-full h-3 -bottom-1 left-0 text-segredo-yellow opacity-30" viewBox="0 0 100 10" preserveAspectRatio="none">
                                        <path d="M0 5 Q 50 10 100 5 L 100 0 Q 50 5 0 0 Z" fill="currentColor" />
                                    </svg>
                                </span>
                            </h1>
                            <p className="text-lg text-gray-600 mb-8 max-w-lg leading-relaxed">
                                Nem sempre é necessário trocar a fechadura. Em muitos casos, uma reparação profissional resolve o problema de forma mais económica e eficaz. Atuamos em toda a cidade de Lisboa com serviço disponível 24 horas.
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
                                    src="/images/reparacao_fechadura.webp"
                                    alt="Reparação de Fechaduras"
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
                        <span className="text-segredo-yellow font-bold uppercase tracking-widest text-xs mb-2 block">Vantagens</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-segredo-black">Benefícios da reparação</h2>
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
                            "Sempre que possível, priorizamos a reparação antes de sugerir a troca, garantindo economia e eficiência."
                        </p>
                    </div>
                </div>
            </section>

            {/* 3. Detailed Content */}
            <section className="py-24 bg-gray-50">
                <div className="container mx-auto px-6 lg:px-12">
                    <div className="flex flex-col lg:flex-row gap-16 items-start">
                        <div className="lg:w-1/2">
                            <h2 className="text-3xl md:text-4xl font-bold text-segredo-black mb-6">Quando é necessário reparar a fechadura?</h2>
                            <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                                A reparação de fechaduras é indicada nas seguintes situações:
                            </p>
                            <ul className="space-y-4 mb-6">
                                {[
                                    "Chave difícil de girar",
                                    "Fechadura emperrada",
                                    "Porta que não fecha corretamente",
                                    "Barulho ou resistência ao trancar",
                                    "Desgaste natural pelo uso",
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
                            <p className="text-gray-600 text-lg leading-relaxed">
                                Se está a enfrentar algum destes problemas em Lisboa, é importante agir rapidamente para evitar que a fechadura deixe de funcionar completamente.
                            </p>

                            <div className="mt-8 p-6 bg-white rounded-xl shadow-sm border border-gray-100">
                                <h3 className="text-xl font-bold text-segredo-black mb-2">Por que escolher o nosso chaveiro?</h3>
                                <p className="text-gray-600 leading-relaxed mb-4">
                                    Somos uma empresa local, com experiência na reparação de fechaduras em Lisboa, atuando com rapidez e profissionalismo.
                                </p>
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {["Atendimento urgente 24h", "Técnicos experientes", "Cobertura completa", "Transparência", "Residencial e Comercial"].map((tag, i) => (
                                        <span key={i} className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-bold rounded-full uppercase tracking-wide">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                                <p className="text-sm text-gray-500">
                                    Atendemos diariamente clientes em Arroios, Benfica, Alvalade, Parque das Nações, Campo de Ourique, Saldanha e outras zonas da cidade.
                                </p>
                            </div>
                        </div>

                        <div className="lg:w-1/2">
                            <div className="bg-white p-8 rounded-3xl shadow-premium border border-gray-100 sticky top-24">
                                <h3 className="text-xl font-bold text-segredo-black mb-6">Como funciona o nosso serviço</h3>
                                <div className="space-y-6">
                                    {[
                                        { step: "01", title: "Contacto imediato", desc: "Explique o problema e a localização em Lisboa." },
                                        { step: "02", title: "Deslocação rápida", desc: "Atendemos Benfica, Alvalade, Arroios, Parque das Nações e toda a região." },
                                        { step: "03", title: "Avaliação técnica no local", desc: "O técnico identifica a causa do problema e verifica se é possível reparar." },
                                        { step: "04", title: "Reparação profissional", desc: "Ajustamos, substituímos peças e garantimos o funcionamento correto." },
                                        { step: "05", title: "Teste final e orientação", desc: "Confirmamos o perfeito funcionamento e orientamos sobre manutenção." }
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
                    <h2 className="text-3xl md:text-4xl font-bold mb-6">🚨 Fechadura com problema em Lisboa?</h2>
                    <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
                        Não espere até ficar trancado fora de casa. Pequenos sinais de falha podem evoluir para um bloqueio total da porta.
                    </p>
                    <p className="text-segredo-yellow font-bold text-lg uppercase tracking-wide">
                        Se precisa de reparação de fechaduras em Lisboa, entre em contacto imediatamente.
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
                            { name: "Miguel Oliveira", location: "Parque das Nações", text: "Achei que tinha de trocar a fechadura toda, mas conseguiram reparar. Poupei dinheiro!" },
                            { name: "Isabel Lima", location: "Lisboa", text: "A chave estava presa e resolveram o problema rapidamente. Recomendo." },
                            { name: "António Pereira", location: "Benfica", text: "Técnico muito profissional e honesto. Ficou a funcionar como nova." }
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
                        <p className="text-gray-600">Reparação de Fechaduras em Lisboa</p>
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
