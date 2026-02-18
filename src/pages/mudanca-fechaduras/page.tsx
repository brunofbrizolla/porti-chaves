import { useEffect } from 'react';
import ServiceContactForm from '../../components/ServiceContactForm';

export default function MudancaFechadurasPage() {
    useEffect(() => {
        document.title = 'Troca de Fechaduras em Portimão | PORTICHAVES';
        window.scrollTo(0, 0);
    }, []);

    const faqs = [
        {
            question: "Quanto tempo demora a troca de fechadura?",
            answer: "A troca de um cilindro ou fechadura simples demora geralmente entre 20 a 40 minutos. Instalações mais complexas ou adaptações em portas blindadas podem demorar um pouco mais, mas os nossos técnicos andam sempre equipados para resolver o problema na hora."
        },
        {
            question: "Têm fechaduras de alta segurança?",
            answer: "Sim, trabalhamos com as melhores marcas do mercado (Dierre, Cisa, Fichet, Iseo, etc.) e dispomos de cilindros de alta segurança com proteção anti-gazua, anti-furo e anti-bumping, bem como chaves incopiáveis."
        },
        {
            question: "Fazem a mudança ao fim de semana?",
            answer: "Sim, realizamos mudanças de fechaduras todos os dias, incluindo sábados, domingos e feriados. A sua segurança não pode esperar."
        },
        {
            question: "É necessário mudar a fechadura toda ou só o segredo?",
            answer: "Muitas vezes basta substituir o cilindro (o 'segredo') para ter chaves novas, mantendo a estrutura da fechadura. O nosso técnico aconselhará a solução mais económica e segura para o seu caso."
        }
    ];

    const servicesList = [
        "Mudar fechadura",
        "Trocar cilindro",
        "Fechadura de segurança",
        "Substituição de canhão",
        "Instalação de fechaduras",
        "Chaves novas",
        "Mudar segredo porta"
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
                                Mudança de Fechaduras<br />
                                <span className="text-[#FDC800]">em Portimão</span>
                            </h1>

                            <p className="text-gray-300 text-base mb-6 max-w-lg leading-relaxed border-t border-gray-700 pt-4">
                                <strong className="text-white">Segurança para a sua casa.</strong> Instalação e substituição imediata de fechaduras e cilindros.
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
                                <span className="text-gray-400 text-xs">Marcas: Dierre, Fichet, Cisa, Iseo e mais.</span>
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
                                        src="/images/reparacao_fechadura.webp"
                                        alt="Mudança de Fechaduras em Portimão"
                                        className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                                    />

                                    {/* Floating Badge 1 - Left */}
                                    <div className="absolute top-[20%] -left-4 bg-[#111111] p-3 rounded-xl border border-gray-700 shadow-xl animate-bounce-slow">
                                        <i className="ri-key-2-fill text-2xl text-[#FDC800]"></i>
                                    </div>

                                    {/* Floating Badge 2 - Right */}
                                    <div className="absolute bottom-[20%] -right-4 bg-[#111111] p-3 rounded-xl border border-gray-700 shadow-xl animate-bounce-slow delay-700">
                                        <i className="ri-shield-check-fill text-2xl text-[#FDC800]"></i>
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
                        <h2 className="text-3xl font-bold text-segredo-black mb-6">Mudou de casa? Perdeu as chaves?</h2>
                        <p className="text-gray-600 leading-relaxed text-lg mb-6">
                            A segurança da sua casa começa na porta de entrada. Se não sabe quem tem cópias das suas chaves antigas, ou se a sua fechadura atual está obsoleta, está na hora de mudar.
                        </p>
                        <p className="text-gray-600 leading-relaxed text-lg mb-6">
                            Na <strong className="text-segredo-black">Portichaves</strong>, garantimos a substituição rápida e profissional de qualquer tipo de fechadura ou cilindro, devolvendo-lhe o controlo total sobre quem entra no seu imóvel.
                        </p>
                        <div className="bg-segredo-yellow/10 p-6 rounded-xl border-l-4 border-segredo-yellow">
                            <p className="font-bold text-segredo-black text-lg">Trocamos e instalamos fechaduras na hora em Portimão.</p>
                        </div>
                    </div>

                    {/* Grid of Sections */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
                        <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100">
                            <h3 className="text-2xl font-bold text-segredo-black mb-4">Instalação de Fechaduras</h3>
                            <p className="text-gray-600 mb-4">Serviço completo de fornecimento e montagem.</p>
                            <p className="text-gray-600 mb-6">
                                Substituímos fechaduras em portas de madeira, alumínio, vidro e portas blindadas. Levamos o material necessário para realizar o serviço numa única visita.
                            </p>
                            <ul className="space-y-2">
                                <li className="flex items-center gap-2"><i className="ri-check-line text-segredo-yellow font-bold"></i> Mudança de casa ou escritório</li>
                                <li className="flex items-center gap-2"><i className="ri-check-line text-segredo-yellow font-bold"></i> Divórcios ou separações</li>
                                <li className="flex items-center gap-2"><i className="ri-check-line text-segredo-yellow font-bold"></i> Perda total de chaves</li>
                                <li className="flex items-center gap-2"><i className="ri-check-line text-segredo-yellow font-bold"></i> Despejos judiciais</li>
                            </ul>
                        </div>

                        <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100">
                            <h3 className="text-2xl font-bold text-segredo-black mb-4">Alta Segurança</h3>
                            <p className="text-gray-600 mb-6">
                                Proteja o que é mais importante.
                            </p>
                            <p className="text-gray-600 mb-6">
                                Atualize a sua fechadura antiga para um sistema moderno de alta segurança. Instalamos cilindros com proteção anti-gazua, anti-furo e chaves patenteadas que não podem ser copiadas sem o cartão de propriedade.
                            </p>
                            <p className="font-bold text-segredo-black">Tranquilidade garantida.</p>
                        </div>
                    </div>

                    {/* 24h & CTA */}
                    <div className="bg-[#111111] text-white p-12 rounded-3xl text-center relative overflow-hidden mb-16">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-segredo-yellow rounded-full blur-[100px] opacity-20 pointer-events-none"></div>
                        <div className="relative z-10">
                            <h3 className="text-3xl font-bold mb-4">Precisa de trocar a fechadura hoje?</h3>
                            <p className="text-gray-300 max-w-2xl mx-auto mb-8 text-lg">
                                Não deixe a segurança da sua porta ao acaso. Contacte-nos para um orçamento gratuito ou serviço de urgência.
                            </p>
                            <a href="tel:+351966054800" className="inline-block bg-[#FDC800] text-black font-bold uppercase tracking-widest px-10 py-4 rounded-full hover:bg-white transition-colors">
                                Pedir Orçamento
                            </a>
                        </div>
                    </div>

                    {/* Services List Tag Cloud */}
                    <div className="text-center">
                        <h4 className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-6">Serviços de Fechaduras</h4>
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

            {/* Testimonials Section */}
            <section className="py-24 bg-gray-50">
                <div className="container mx-auto px-6 lg:px-12">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-segredo-black mb-4">O que dizem os nossos clientes</h2>
                        <p className="text-gray-600">A opinião de quem confia no nosso trabalho</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { name: "Pedro Martins", location: "Portimão", text: "Mudei de casa e trocaram o canhão da porta na hora. Rápido e eficaz." },
                            { name: "Sofia Costa", location: "Praia da Rocha", text: "Excelente serviço. O técnico explicou a diferença entre as fechaduras e ajudou a escolher a mais segura." },
                            { name: "Carlos Sousa", location: "Alvor", text: "Preço justo e trabalho muito bem feito. Recomendo a todos." }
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
                        <h2 className="text-3xl md:text-4xl font-bold text-segredo-black mb-4">Perguntas Frequentes</h2>
                        <p className="text-gray-600">Mudança de Fechaduras em Portimão</p>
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
