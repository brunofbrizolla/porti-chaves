import { useEffect } from 'react';
import ServiceContactForm from '../../components/ServiceContactForm';

export default function AberturaCarrosPage() {
    useEffect(() => {
        document.title = 'Abertura de Carros 24h | PORTICHAVES - Portimão';
        window.scrollTo(0, 0);
    }, []);

    const faqs = [
        {
            question: "A abertura danifica o carro?",
            answer: "Não. Utilizamos ferramentas especializadas (pick tools, almofadas de ar, etc.) para abrir a porta do seu veículo sem causar qualquer dano à pintura, vidros ou fechadura."
        },
        {
            question: "Fazem chaves codificadas?",
            answer: "Sim, além da abertura, também temos equipamento para duplicação e programação de chaves com chip/transponder para a maioria das marcas automóveis."
        },
        {
            question: "Quanto tempo demoram a chegar?",
            answer: "O nosso piquete de emergência em Portimão costuma chegar ao local em 20 a 30 minutos, dependendo do trânsito."
        },
        {
            question: "Abrem qualquer marca de carro?",
            answer: "Sim, os nossos técnicos estão formados para abrir viaturas de praticamente todas as marcas e modelos, incluindo BMW, Mercedes, Audi, VW, Renault, entre outras."
        }
    ];

    const servicesList = [
        "Abertura de carros",
        "Abertura de viaturas",
        "Abertura de automóveis",
        "Abrir carro urgente",
        "Abertura de fechadura de viatura",
        "Abertura de fechadura automóvel",
        "Serviço de abertura 24 horas em Portimão"
    ];

    return (
        <div className="min-h-screen bg-white font-sans text-gray-900">

            {/* 1. Hero Section - Updated Copy */}
            <section className="relative bg-[#111111] text-white pt-24 pb-12 lg:pt-32 lg:pb-20 overflow-hidden min-h-[80vh] lg:h-screen lg:max-h-[900px] flex items-center">
                <div className="container mx-auto px-6 lg:px-12">
                    <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">

                        {/* Left Content */}
                        <div className="lg:w-1/2 z-10">
                            <h1 className="text-3xl md:text-4xl lg:text-5xl font-sans font-bold leading-tight mb-4">
                                Abertura de Portas<br />
                                de Automóvel <span className="text-[#FDC800]">em Portimão</span>
                            </h1>

                            <p className="text-gray-300 text-base mb-6 max-w-lg leading-relaxed border-t border-gray-700 pt-4">
                                <strong className="text-white">Precisa de abrir o seu carro com urgência?</strong> Ligue já para a Portichaves!
                            </p>

                            <div className="flex flex-col sm:flex-row gap-3 items-center">
                                <a href="tel:+351966054800" className="w-full sm:w-auto px-6 py-3 bg-[#FDC800] text-black font-bold uppercase tracking-widest text-xs hover:bg-yellow-400 transition-all shadow-[0_0_20px_rgba(253,200,0,0.3)] hover:shadow-[0_0_30px_rgba(253,200,0,0.5)] rounded-full flex items-center justify-center gap-2">
                                    Ligar agora <i className="ri-phone-fill text-lg"></i>
                                </a>

                                <a href="https://wa.me/351966054800" target="_blank" rel="noreferrer" className="w-full sm:w-auto px-6 py-3 bg-gray-800 text-white font-bold uppercase tracking-widest text-xs hover:bg-gray-700 transition-all border border-gray-700 rounded-full flex items-center justify-center gap-2">
                                    <i className="ri-whatsapp-line text-lg"></i> WhatsApp
                                </a>
                            </div>

                            <div className="mt-6 flex items-center gap-2">
                                <span className="text-gray-400 text-xs">Atendimento rápido, seguro e disponível 24 horas.</span>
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
                                        src="/images/porta_carro_frontal.webp"
                                        alt="Abertura de Carros em Portimão"
                                        className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                                    />

                                    {/* Floating Badge 1 - Left */}
                                    <div className="absolute top-[20%] -left-4 bg-[#111111] p-3 rounded-xl border border-gray-700 shadow-xl animate-bounce-slow">
                                        <i className="ri-roadster-fill text-2xl text-[#FDC800]"></i>
                                    </div>

                                    {/* Floating Badge 2 - Right */}
                                    <div className="absolute bottom-[20%] -right-4 bg-[#111111] p-3 rounded-xl border border-gray-700 shadow-xl animate-bounce-slow delay-700">
                                        <i className="ri-key-fill text-2xl text-[#FDC800]"></i>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* 2. Main Content Sections */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-6 lg:px-12 max-w-5xl">

                    {/* Intro */}
                    <div className="mb-16">
                        <h2 className="text-3xl font-bold text-segredo-black mb-6">Problemas com a chave? Respire.</h2>
                        <p className="text-gray-600 leading-relaxed text-lg mb-6">
                            Deixou a chave dentro do carro? Perdeu-a? A fechadura bloqueou? <strong>Não parta o vidro. Não force a porta.</strong> Não transforme um problema simples numa conta de centenas de euros.
                        </p>
                        <p className="text-gray-600 leading-relaxed text-lg mb-6">
                            A <strong className="text-segredo-black">Portichaves</strong>, em Portimão, é especialista em abertura de portas de automóvel sem causar danos. Abrimos o seu veículo com técnicas profissionais, sem estragar o canhão da fechadura, sem danificar a carroçaria e sem partir vidros.
                        </p>
                        <div className="bg-segredo-yellow/10 p-6 rounded-xl border-l-4 border-segredo-yellow">
                            <p className="font-bold text-segredo-black text-lg">Volta à estrada num instante.</p>
                        </div>
                    </div>

                    {/* Grid of Sections */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
                        <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100">
                            <h3 className="text-2xl font-bold text-segredo-black mb-4">Abertura de Viaturas em Portimão</h3>
                            <p className="text-gray-600 mb-4">Vai tentar resolver sozinho? Má ideia.</p>
                            <p className="text-gray-600 mb-6">
                                A Portichaves é perita na abertura de viaturas de todas as marcas e modelos. Trabalhamos com métodos não destrutivos e ferramentas profissionais que garantem um serviço eficaz e seguro.
                            </p>
                            <ul className="space-y-2">
                                <li className="flex items-center gap-2"><i className="ri-check-line text-segredo-yellow font-bold"></i> Intervenção rápida</li>
                                <li className="flex items-center gap-2"><i className="ri-check-line text-segredo-yellow font-bold"></i> Técnicos experientes</li>
                                <li className="flex items-center gap-2"><i className="ri-check-line text-segredo-yellow font-bold"></i> Preços justos</li>
                                <li className="flex items-center gap-2"><i className="ri-check-line text-segredo-yellow font-bold"></i> Disponível 24h em Portimão e arredores</li>
                            </ul>
                        </div>

                        <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100">
                            <h3 className="text-2xl font-bold text-segredo-black mb-4">Abertura de Carros Urgente</h3>
                            <p className="text-gray-600 mb-6">
                                Perdeu a chave do carro? Quanto mais tempo passa, maior o risco.
                            </p>
                            <p className="text-gray-600 mb-6">
                                A nossa equipa desloca-se rapidamente em Portimão para executar a abertura de carros com total profissionalismo. Conhecemos as melhores técnicas para desbloquear veículos modernos e tradicionais sem causar danos.
                            </p>
                            <p className="font-bold text-segredo-black">Rapidez. Segurança. Profissionalismo.</p>
                        </div>
                    </div>

                    {/* 24h & CTA */}
                    <div className="bg-[#111111] text-white p-12 rounded-3xl text-center relative overflow-hidden mb-16">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-segredo-yellow rounded-full blur-[100px] opacity-20 pointer-events-none"></div>
                        <div className="relative z-10">
                            <h3 className="text-3xl font-bold mb-4">Abertura de Veículos 24 Horas</h3>
                            <p className="text-gray-300 max-w-2xl mx-auto mb-8 text-lg">
                                Problemas fora de horas? Acontece sempre nos piores momentos, claro. A Portichaves presta serviço de abertura de veículos 24 horas por dia. Estamos preparados para responder a qualquer urgência, seja de dia, de noite, fins de semana ou feriados.
                            </p>
                            <a href="tel:+351966054800" className="inline-block bg-[#FDC800] text-black font-bold uppercase tracking-widest px-10 py-4 rounded-full hover:bg-white transition-colors">
                                Basta ligar. Nós tratamos do resto.
                            </a>
                        </div>
                    </div>

                    {/* Services List Tag Cloud */}
                    <div className="text-center">
                        <h4 className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-6">Serviços de Abertura de Urgência</h4>
                        <div className="flex flex-wrap justify-center gap-3">
                            {servicesList.map((item, i) => (
                                <span key={i} className="bg-gray-100 text-gray-700 px-4 py-2 rounded-full text-sm font-medium">
                                    {item}
                                </span>
                            ))}
                        </div>
                    </div>

                </div>
            </section>

            {/* 4. FAQ Section - Kept for SEO/User Value, renamed context if needed */}
            <section className="py-24 bg-gray-50">
                <div className="container mx-auto px-6 lg:px-12 max-w-4xl">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-segredo-black mb-4">Dúvidas Comuns</h2>
                    </div>

                    <div className="space-y-4">
                        {faqs.map((faq, index) => (
                            <details key={index} className="group bg-white rounded-xl border border-gray-200 open:border-segredo-yellow transition-all duration-300">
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
