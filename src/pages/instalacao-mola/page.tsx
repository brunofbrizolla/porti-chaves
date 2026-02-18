import { useEffect } from 'react';
import ServiceContactForm from '../../components/ServiceContactForm';

export default function InstalacaoMolaPage() {
    useEffect(() => {
        document.title = 'Instalação de Mola Aérea e Chão | PORTICHAVES - Portimão';
        window.scrollTo(0, 0);
    }, []);

    const faqs = [
        {
            question: "Qual a diferença entre mola aérea e de chão?",
            answer: "A mola aérea é instalada no topo da porta e é ideal para portas de madeira ou alumínio. A mola de chão (pavimento) fica embutida e é a solução padrão para portas de vidro temperado ou portas muito pesadas de entrada de edifícios."
        },
        {
            question: "A mola serve para qualquer porta?",
            answer: "Não, cada porta exige uma mola com a força adequada ao seu peso e largura. Uma mola incorreta pode tornar a porta difícil de abrir ou não a fechar totalmente. Os nossos técnicos selecionam o modelo certificado (Força 2 a 6) mais apropriado."
        },
        {
            question: "Vocês fazem apenas a instalação?",
            answer: "Prestamos um serviço completo: instalação de molas novas, substituição de molas avariadas (que perdem óleo ou força) e afinação/regulação de velocidade para garantir um fecho suave e seguro."
        },
        {
            question: "A mola impede que a porta bata com o vento?",
            answer: "Sim, a principal função da mola hidráulica é controlar o fecho da porta. Ela impede que a porta bata com correntes de ar, protegendo a fechadura e os vidros, e garante que a porta fica sempre trancada para segurança do condomínio ou loja."
        }
    ];

    const benefits = [
        {
            icon: "ri-windy-line",
            title: "Fim das Batidas",
            desc: "Evita que a porta bata com correntes de ar, protegendo a estrutura."
        },
        {
            icon: "ri-settings-4-line",
            title: "Fechamento Controlado",
            desc: "Velocidade e força ajustáveis para garantir segurança."
        },
        {
            icon: "ri-building-4-line",
            title: "Ideal para Condomínios",
            desc: "Garante que a porta de entrada fique sempre fechada."
        },
        {
            icon: "ri-loop-left-line",
            title: "Alta Durabilidade",
            desc: "Trabalhamos com marcas resistentes a uso intenso (Dorma, Geze, etc)."
        }
    ];

    return (
        <div className="min-h-screen bg-white font-sans text-gray-900">

            {/* 1. Hero Section - Dark Theme Remodel (Compact) */}
            <section className="relative bg-[#111111] text-white pt-24 pb-12 lg:pt-32 lg:pb-20 overflow-hidden h-screen max-h-[900px] flex items-center">
                <div className="container mx-auto px-6 lg:px-12">
                    <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">

                        {/* Left Content */}
                        <div className="lg:w-1/2 z-10">
                            <h1 className="text-3xl md:text-4xl lg:text-5xl font-sans font-bold leading-tight mb-4">
                                Instalação de Mola<br />
                                <span className="text-[#FDC800]">Aérea e de Chão</span>
                            </h1>

                            <p className="text-gray-300 text-base mb-6 max-w-lg leading-relaxed border-t border-gray-700 pt-4">
                                <strong className="text-white">Para Condomínios e Lojas.</strong> Controle o fechamento da porta, evite batidas e melhore o conforto térmico.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-3 items-center">
                                <a href="tel:+351966054800" className="w-full sm:w-auto px-6 py-3 bg-[#FDC800] text-black font-bold uppercase tracking-widest text-xs hover:bg-yellow-400 transition-all shadow-[0_0_20px_rgba(253,200,0,0.3)] hover:shadow-[0_0_30px_rgba(253,200,0,0.5)] rounded-full flex items-center justify-center gap-2">
                                    Pedir Orçamento <i className="ri-phone-fill text-lg"></i>
                                </a>

                                <a href="https://wa.me/351966054800" target="_blank" rel="noreferrer" className="w-full sm:w-auto px-6 py-3 bg-gray-800 text-white font-bold uppercase tracking-widest text-xs hover:bg-gray-700 transition-all border border-gray-700 rounded-full flex items-center justify-center gap-2">
                                    <i className="ri-whatsapp-line text-lg"></i> WhatsApp
                                </a>
                            </div>

                            <div className="mt-6 flex items-center gap-2">
                                <div className="flex text-[#FDC800] text-xs">
                                    <i className="ri-star-fill"></i>
                                    <i className="ri-star-fill"></i>
                                    <i className="ri-star-fill"></i>
                                    <i className="ri-star-fill"></i>
                                    <i className="ri-star-fill"></i>
                                </div>
                                <span className="text-gray-400 text-xs">Instalação e regulação profissional</span>
                            </div>
                        </div>

                        {/* Right Image with Background Shape */}
                        <div className="lg:w-1/2 relative flex justify-center lg:justify-end">
                            <div className="relative w-full max-w-[380px] aspect-[4/5]">
                                {/* Yellow Background Shape */}
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-[#FDC800] rounded-[2.5rem] rotate-6 opacity-90 z-0"></div>

                                {/* Image Container */}
                                <div className="relative z-10 w-full h-full rounded-2xl overflow-hidden shadow-2xl border-4 border-white/5">
                                    <img
                                        src="/images/instalacao_mola_aerea_chao.webp"
                                        alt="Instalação de Mola em Portimão"
                                        className="w-full h-full object-cover object-top transform hover:scale-105 transition-transform duration-700"
                                    />

                                    {/* Floating Badge 1 - Left */}
                                    <div className="absolute top-[20%] -left-4 bg-[#111111] p-3 rounded-xl border border-gray-700 shadow-xl animate-bounce-slow">
                                        <i className="ri-door-open-fill text-2xl text-[#FDC800]"></i>
                                    </div>

                                    {/* Floating Badge 2 - Right */}
                                    <div className="absolute bottom-[20%] -right-4 bg-[#111111] p-3 rounded-xl border border-gray-700 shadow-xl animate-bounce-slow delay-700">
                                        <i className="ri-settings-4-fill text-2xl text-[#FDC800]"></i>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* 2. Benefits Grid - VoltsFlow Cards */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-6 lg:px-12">
                    <div className="text-center mb-16">
                        <span className="text-segredo-yellow font-bold uppercase tracking-widest text-xs mb-2 block">Benefícios</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-segredo-black">Por que instalar?</h2>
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
                </div>
            </section>

            {/* 3. Detailed Content */}
            <section className="py-24 bg-gray-50">
                <div className="container mx-auto px-6 lg:px-12">
                    <div className="flex flex-col lg:flex-row gap-16 items-center">
                        <div className="lg:w-1/2">
                            <h2 className="text-3xl md:text-4xl font-bold text-segredo-black mb-6">Controle e Segurança</h2>
                            <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                                Portas que batem com força ou ficam entreabertas são um risco para a segurança e um incômodo sonoro.
                            </p>
                            <ul className="space-y-4">
                                {[
                                    "Portas de entrada de prédios",
                                    "Lojas e Comércio",
                                    "Portas corta-fogo",
                                    "Portas de vidro temperado"
                                ].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3">
                                        <div className="w-6 h-6 rounded-full bg-segredo-yellow/20 flex items-center justify-center text-segredo-yellow font-bold">
                                            <i className="ri-check-line"></i>
                                        </div>
                                        <span className="text-gray-700 font-medium">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="lg:w-1/2">
                            <div className="bg-white p-8 rounded-3xl shadow-premium border border-gray-100">
                                <h3 className="text-xl font-bold text-segredo-black mb-6">Aplicações Ideais</h3>
                                <div className="space-y-6">
                                    {[
                                        { step: "01", title: "Condomínios", desc: "Evita que a porta principal fique aberta." },
                                        { step: "02", title: "Lojas", desc: "Mantém a climatização e evita poeira." },
                                        { step: "03", title: "Escritórios", desc: "Controle de acesso e privacidade." }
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
                            { name: "Administração Condomínio", location: "Alvor", text: "A porta da entrada já não bate com o vento. Os condóminos agradecem o silêncio." },
                            { name: "Loja ABC", location: "Portimão", text: "Instalação rápida e mola de qualidade. A porta agora fecha sempre suavemente." },
                            { name: "Paulo Mendes", location: "Lagoa", text: "Resolveram o problema da porta que ficava sempre aberta. Muito bom serviço." }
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

            {/* 4. FAQ Section */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-6 lg:px-12 max-w-4xl">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-segredo-black mb-4">Dúvidas Comuns</h2>
                        <p className="text-gray-600">Perguntas sobre molas hidráulicas.</p>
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

            {/* 5. CTA Section */}
            {/* 6. Form Section */}
            <ServiceContactForm />


        </div>
    );
}
