import { useEffect } from 'react';
import ServiceContactForm from '../../components/ServiceContactForm';

export default function ReparacaoFechadurasPage() {
    useEffect(() => {
        document.title = 'Reparação de Fechaduras em Portimão | PORTICHAVES';
        window.scrollTo(0, 0);
    }, []);

    const faqs = [
        {
            question: "Vale mais a pena reparar ou trocar?",
            answer: "Depende do estado da fechadura. Se for uma avaria simples (ex: mola partida, desafinação), a reparação é mais económica e eficaz. Se a fechadura estiver muito desgastada ou obsoleta, aconselhamos a troca por segurança."
        },
        {
            question: "Reparam fechaduras de portas blindadas?",
            answer: "Sim, somos especialistas em reparação de fechaduras de alta segurança de portas blindadas (Dierre, Fichet, etc.). Substituímos segredos, molas e trincos."
        },
        {
            question: "A chave roda mas não abre. Tem arranjo?",
            answer: "Sim, isso é um sintoma comum de desafinação ou peça partida no interior. Normalmente conseguimos reparar sem necessidade de substituir a fechadura completa."
        },
        {
            question: "Dão garantia da reparação?",
            answer: "Sim, todas as nossas reparações têm garantia. Se o problema persistir, voltamos para resolver sem custos adicionais."
        }
    ];

    const benefits = [
        {
            icon: "ri-tools-line",
            title: "Poupança",
            desc: "Reparar é muitas vezes mais económico do que substituir a fechadura completa."
        },
        {
            icon: "ri-settings-4-line",
            title: "Manutenção",
            desc: "Aumente a durabilidade da sua porta com uma manutenção profissional."
        },
        {
            icon: "ri-home-gear-line",
            title: "Portas Blindadas",
            desc: "Especialistas em reparação de mecanismos Dierre, Fichet e outras marcas."
        },
        {
            icon: "ri-time-flash-line",
            title: "Serviço Rápido",
            desc: "Resolvemos o problema na hora, com peças de substituição em stock."
        }
    ];

    const servicesList = [
        "Reparação de fechaduras",
        "Aranhiços portas blindadas",
        "Molas de portas",
        "Afinação de portas",
        "Substituição de trincos",
        "Fechadura encravada",
        "Manutenção condomínios"
    ];

    return (
        <div className="min-h-screen bg-white font-sans text-gray-900">

            {/* 1. Hero Section - Dark Theme Remodel (Compact) */}
            <section className="relative bg-[#111111] text-white pt-24 pb-12 lg:pt-32 lg:pb-20 overflow-hidden min-h-[80vh] lg:h-screen lg:max-h-[900px] flex items-center">
                <div className="container mx-auto px-6 lg:px-12">
                    <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">

                        {/* Left Content */}
                        <div className="lg:w-1/2 z-10">
                            <h1 className="text-3xl md:text-4xl lg:text-5xl font-sans font-bold leading-tight mb-4">
                                Reparação de Fechaduras<br />
                                <span className="text-[#FDC800]">em Portimão</span>
                            </h1>

                            <p className="text-gray-300 text-base mb-6 max-w-lg leading-relaxed border-t border-gray-700 pt-4">
                                <strong className="text-white">A porta não abre bem?</strong> Reparação e afinação de fechaduras, trincos e portas blindadas. Poupe dinheiro reparando.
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
                                <span className="text-gray-400 text-xs">Assistência técnica especializada</span>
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
                                        alt="Reparação de Fechaduras em Portimão"
                                        className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                                    />

                                    {/* Floating Badge 1 - Left */}
                                    <div className="absolute top-[20%] -left-4 bg-[#111111] p-3 rounded-xl border border-gray-700 shadow-xl animate-bounce-slow">
                                        <i className="ri-tools-fill text-2xl text-[#FDC800]"></i>
                                    </div>

                                    {/* Floating Badge 2 - Right */}
                                    <div className="absolute bottom-[20%] -right-4 bg-[#111111] p-3 rounded-xl border border-gray-700 shadow-xl animate-bounce-slow delay-700">
                                        <i className="ri-settings-3-fill text-2xl text-[#FDC800]"></i>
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
                        <span className="text-segredo-yellow font-bold uppercase tracking-widest text-xs mb-2 block">Soluções</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-segredo-black">Por que reparar?</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 justify-center">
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
                <div className="container mx-auto px-6 lg:px-12 max-w-5xl">

                    {/* Intro */}
                    <div className="mb-16">
                        <h2 className="text-3xl font-bold text-segredo-black mb-6">A sua fechadura está a dar problemas?</h2>
                        <p className="text-gray-600 leading-relaxed text-lg mb-6">
                            Key difícil de rodar? Trinco que não recolhe? Porta que não fecha bem? Estes são sinais de desgaste que, se ignorados, podem levar a uma fechadura bloqueada e custos mais elevados.
                        </p>
                        <p className="text-gray-600 leading-relaxed text-lg mb-6">
                            A <strong className="text-segredo-black">Portichaves</strong> realiza a manutenção e reparação de todo o tipo de fechaduras em Portimão. O nosso objetivo é recuperar o bom funcionamento da sua porta, prolongando a vida útil dos equipamentos.
                        </p>
                        <div className="bg-segredo-yellow/10 p-6 rounded-xl border-l-4 border-segredo-yellow">
                            <p className="font-bold text-segredo-black text-lg">Não force a chave! Ligue-nos para evitar partir a chave na fechadura.</p>
                        </div>
                    </div>

                    {/* Grid of Sections */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
                        <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100">
                            <h3 className="text-2xl font-bold text-segredo-black mb-4">Serviços de Reparação</h3>
                            <p className="text-gray-600 mb-4">Resolvemos avarias mecânicas.</p>
                            <p className="text-gray-600 mb-6">
                                Dispomos de peças e acessórios para reparar as marcas mais comuns de fechaduras.
                            </p>
                            <ul className="space-y-2">
                                <li className="flex items-center gap-2"><i className="ri-check-line text-segredo-yellow font-bold"></i> Substituição de molas e trincos</li>
                                <li className="flex items-center gap-2"><i className="ri-check-line text-segredo-yellow font-bold"></i> Afinação de portas descaídas</li>
                                <li className="flex items-center gap-2"><i className="ri-check-line text-segredo-yellow font-bold"></i> Reparação de cilindros</li>
                                <li className="flex items-center gap-2"><i className="ri-check-line text-segredo-yellow font-bold"></i> Lubrificação e limpeza técnica</li>
                            </ul>
                        </div>

                        <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100">
                            <h3 className="text-2xl font-bold text-segredo-black mb-4">Portas Blindadas</h3>
                            <p className="text-gray-600 mb-6">
                                Especialistas em alta segurança.
                            </p>
                            <p className="text-gray-600 mb-6">
                                As portas blindadas requerem uma manutenção especializada. Reparamos e substituímos segredos, "aranhiços" e sistemas de trancamento de portas Dierre, Fichet, entre outras.
                            </p>
                            <p className="font-bold text-segredo-black">Recupere a segurança da sua porta.</p>
                        </div>
                    </div>

                    {/* 24h & CTA */}
                    <div className="bg-[#111111] text-white p-12 rounded-3xl text-center relative overflow-hidden mb-16">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-segredo-yellow rounded-full blur-[100px] opacity-20 pointer-events-none"></div>
                        <div className="relative z-10">
                            <h3 className="text-3xl font-bold mb-4">Avaria urgente?</h3>
                            <p className="text-gray-300 max-w-2xl mx-auto mb-8 text-lg">
                                Temos piquetes de assistência técnica prontos a intervir em Portimão e arredores.
                            </p>
                            <a href="tel:+351966054800" className="inline-block bg-[#FDC800] text-black font-bold uppercase tracking-widest px-10 py-4 rounded-full hover:bg-white transition-colors">
                                Pedir Assistência
                            </a>
                        </div>
                    </div>

                    {/* Services List Tag Cloud */}
                    <div className="text-center">
                        <h4 className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-6">Serviços de Manutenção</h4>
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
                            { name: "Miguel Rocha", location: "Portimão", text: "A porta do prédio não fechava. Afinaram a mola e ficou como nova." },
                            { name: "Joana Dias", location: "Mexilhoeira Grande", text: "Conseguiram reparar a fechadura antiga da minha loja, poupei imenso dinheiro." },
                            { name: "António Silva", location: "Alvor", text: "Técnico muito profissional, resolveu o problema da porta blindada rapidamente." }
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
                        <p className="text-gray-600">Reparação de Fechaduras em Portimão</p>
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
