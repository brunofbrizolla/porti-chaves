import { useEffect } from 'react';
import ServiceContactForm from '../../components/ServiceContactForm';

export default function TrincoEletricosPage() {
    useEffect(() => {
        document.title = 'Instalação de Trinco Elétrico em Lisboa | Chaveiro Serralheiro';
        window.scrollTo(0, 0);
    }, []);

    const faqs = [
        {
            question: "O trinco elétrico funciona com qualquer intercomunicador?",
            answer: "Na maioria dos casos, sim. Os trincos elétricos são compatíveis com a grande maioria dos intercomunicadores e vídeo-porteiros existentes no mercado. Verificamos a voltagem (12V AC/DC) para garantir o funcionamento correto."
        },
        {
            question: "É possível instalar em portas antigas?",
            answer: "Sim, é possível instalar trincos elétricos em portas de madeira, alumínio ou ferro, mesmo que sejam antigas. Realizamos a adaptação necessária na testa da fechadura para integrar o sistema de abertura remota."
        },
        {
            question: "O serviço inclui ligação elétrica?",
            answer: "Sim, o nosso serviço 'chave na mão' inclui a montagem mecânica do trinco e as respetivas ligações elétricas ao sistema de intercomunicação do prédio ou escritório, garantindo que tudo fica a funcionar na perfeição."
        },
        {
            question: "Atendem condomínios?",
            answer: "Sim, somos parceiros de confiança de muitos condomínios em Lisboa. Instalamos e substituímos trincos elétricos em portas de entrada de prédios, garagens e portões, resolvendo problemas comuns de portas que não abrem."
        },
        {
            question: "O atendimento é rápido?",
            answer: "Sim, compreendemos a urgência quando a porta de um prédio não abre ou não fecha. Deslocamo-nos rapidamente a qualquer zona de Lisboa para reparar ou substituir o trinco elétrico, restabelecendo a segurança e o acesso."
        }
    ];

    const benefits = [
        {
            icon: "ri-remote-control-line",
            title: "Maior controlo",
            desc: "Maior controlo de acesso para residentes e funcionários."
        },
        {
            icon: "ri-shield-star-line",
            title: "Mais segurança",
            desc: "Mais segurança para prédios, condomínios e empresas."
        },
        {
            icon: "ri-video-chat-line",
            title: "Integração vídeo",
            desc: "Integração perfeita com sistemas de vídeo porteiro."
        },
        {
            icon: "ri-flashlight-line",
            title: "Solução moderna",
            desc: "Solução moderna e funcional para o seu imóvel."
        },
        {
            icon: "ri-tools-fill",
            title: "Instalação Profissional",
            desc: "Instalação profissional e segura em Lisboa."
        },
        {
            icon: "ri-run-line",
            title: "Atendimento Rápido",
            desc: "Atendimento rápido e eficiente."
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
                                Segurança e Controlo de Acesso Profissional
                            </span>
                            <h1 className="text-4xl lg:text-6xl font-bold leading-tight mb-6 text-segredo-black">
                                Instalação de Trinco <br />
                                <span className="text-segredo-yellow relative inline-block">
                                    Elétrico em Lisboa
                                    <svg className="absolute w-full h-3 -bottom-1 left-0 text-segredo-yellow opacity-30" viewBox="0 0 100 10" preserveAspectRatio="none">
                                        <path d="M0 5 Q 50 10 100 5 L 100 0 Q 50 5 0 0 Z" fill="currentColor" />
                                    </svg>
                                </span>
                            </h1>
                            <p className="text-lg text-gray-600 mb-8 max-w-lg leading-relaxed">
                                Precisa de instalação de trinco elétrico em Lisboa para maior segurança e controlo de acesso? Trabalhamos com instalação e substituição de trincos elétricos para prédios, condomínios, moradias, escritórios e estabelecimentos comerciais em toda a cidade.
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
                                    src="/images/trinco_eletrico.webp"
                                    alt="Instalação de Trinco Elétrico"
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
                        <h2 className="text-3xl md:text-4xl font-bold text-segredo-black">Benefícios da instalação</h2>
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
                    <div className="text-center mt-12">
                        <p className="text-xl text-gray-700 max-w-3xl mx-auto italic">
                            "O trinco elétrico aumenta a segurança e reduz o risco de acessos não autorizados."
                        </p>
                    </div>
                </div>
            </section>

            {/* 3. Detailed Content */}
            <section className="py-24 bg-gray-50">
                <div className="container mx-auto px-6 lg:px-12">
                    <div className="flex flex-col lg:flex-row gap-16 items-start">
                        <div className="lg:w-1/2">
                            <h2 className="text-3xl md:text-4xl font-bold text-segredo-black mb-6">Quando instalar um trinco elétrico?</h2>
                            <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                                A instalação de trinco elétrico é ideal para:
                            </p>
                            <ul className="space-y-4 mb-6">
                                {[
                                    "Prédios residenciais",
                                    "Condomínios",
                                    "Escritórios",
                                    "Consultórios",
                                    "Lojas e espaços comerciais",
                                    "Moradias com sistema de vídeo porteiro"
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
                                Se pretende modernizar o acesso ao seu imóvel em Lisboa, o trinco elétrico é uma solução prática e segura.
                            </p>

                            <div className="mt-8 p-6 bg-white rounded-xl shadow-sm border border-gray-100">
                                <h3 className="text-xl font-bold text-segredo-black mb-2">Por que escolher o nosso serviço em Lisboa?</h3>
                                <p className="text-gray-600 leading-relaxed mb-4">
                                    Somos especialistas em instalação de trinco elétrico em Lisboa, com experiência em soluções residenciais e comerciais.
                                </p>
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {["Técnicos qualificados", "Atendimento rápido", "Instalação segura", "Transparência", "Suporte técnico"].map((tag, i) => (
                                        <span key={i} className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-bold rounded-full uppercase tracking-wide">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                                <p className="text-sm text-gray-500">
                                    Atendemos condomínios e empresas em Arroios, Benfica, Alvalade, Parque das Nações, Campo de Ourique e outras zonas da cidade.
                                </p>
                            </div>
                        </div>

                        <div className="lg:w-1/2">
                            <div className="bg-white p-8 rounded-3xl shadow-premium border border-gray-100 sticky top-24">
                                <h3 className="text-xl font-bold text-segredo-black mb-6">Como funciona o serviço de instalação</h3>
                                <div className="space-y-6">
                                    {[
                                        { step: "01", title: "Contacto e avaliação", desc: "Explique o tipo de porta e sistema existente (intercomunicador, vídeo porteiro, etc.)." },
                                        { step: "02", title: "Deslocação ao local", desc: "Atendemos Benfica, Alvalade, Arroios, Parque das Nações, Lumiar, Olivais, Areeiro e toda a região de Lisboa." },
                                        { step: "03", title: "Análise técnica", desc: "Verificamos compatibilidade elétrica e estrutural da porta." },
                                        { step: "04", title: "Instalação profissional", desc: "Realizamos a instalação do trinco elétrico com ajuste preciso e ligação segura." },
                                        { step: "05", title: "Testes e orientação", desc: "Testamos o funcionamento e explicamos como utilizar corretamente o sistema." }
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
                    <h2 className="text-3xl md:text-4xl font-bold mb-6">Quer modernizar o acesso do seu prédio em Lisboa?</h2>
                    <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
                        Um sistema de trinco elétrico bem instalado melhora a segurança e a comodidade de todos os utilizadores.
                    </p>
                    <p className="text-segredo-yellow font-bold text-lg uppercase tracking-wide">
                        Entre em contacto connosco para avaliação e orçamento.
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
                            { name: "Condomínio Flores", location: "Alvalade", text: "Substituíram o trinco elétrico do prédio. Agora funciona perfeitamente com o porteiro." },
                            { name: "Clínica Dentária Lisboa", location: "Lisboa", text: "Instalação profissional no nosso escritório. Maior segurança e controlo de acesso." },
                            { name: "Sandra Nunes", location: "Olivais", text: "Muito prático. O técnico explicou tudo sobre o funcionamento. Recomendo." }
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
                        <p className="text-gray-600">Trinco Elétrico em Lisboa</p>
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
