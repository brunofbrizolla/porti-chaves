import { useEffect } from 'react';
import ServiceContactForm from '../../components/ServiceContactForm';

export default function ProgramacaoComandosPage() {
    useEffect(() => {
        document.title = 'Programação de Comandos e Chaves | PORTICHAVES';
        window.scrollTo(0, 0);
    }, []);

    const faqs = [
        {
            question: "Fazem cópia de qualquer comando de garagem?",
            answer: "Copiamos cerca de 90% dos comandos de garagem e portões existentes no mercado (códigos fixos e Rolling Code). Traga o seu comando original para testarmos a frequência e compatibilidade na hora."
        },
        {
            question: "Programam chaves de automóvel?",
            answer: "Sim, programamos chaves com chip (imobilizador) e comandos para a maioria das marcas de automóveis. É uma solução mais económica que na marca, mantendo a qualidade e funcionalidade."
        },
        {
            question: "O meu comando deixou de funcionar, tem reparação?",
            answer: "Muitas vezes o problema é apenas pilha fraca, botões gastos ou dessoldados. Fazemos a substituição de pilhas, micro-switchs e carcaças. Se não tiver reparação, temos comandos compatíveis novos."
        },
        {
            question: "Quanto tempo demora a copiar um comando?",
            answer: "A maioria das cópias de comandos de garagem é feita na hora, em poucos minutos. Para chaves de automóvel, o processo pode demorar um pouco mais dependendo da marca e modelo."
        },
        {
            question: "Têm comandos originais?",
            answer: "Temos uma vasta gama de comandos originais e também opções compatíveis de alta qualidade, que são mais resistentes e económicos que os originais."
        }
    ];

    const benefits = [
        {
            icon: "ri-remote-control-2-line",
            title: "Cópia na Hora",
            desc: "Duplicação rápida de comandos de garagem e portões."
        },
        {
            icon: "ri-car-key-line",
            title: "Chaves Auto",
            desc: "Programação de chaves com chip e comando para carros."
        },
        {
            icon: "ri-battery-charge-line",
            title: "Reparação",
            desc: "Mudança de pilhas, botões e carcaças danificadas."
        },
        {
            icon: "ri-money-euro-circle-line",
            title: "Económico",
            desc: "Soluções mais baratas que as marcas originais."
        }
    ];

    const servicesList = [
        "Comandos de Garagem",
        "Chaves Automóvel",
        "Cópia Rolling Code",
        "Substituição de Pilhas",
        "Carcaças de Chaves",
        "Micro-switchs",
        "Comandos Universais"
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
                                Programação de<br />
                                <span className="text-[#FDC800]">Comandos</span>
                            </h1>

                            <p className="text-gray-300 text-base mb-6 max-w-lg leading-relaxed border-t border-gray-700 pt-4">
                                <strong className="text-white">Soluções para garagem e automóvel.</strong> Duplicação e programação de comandos e chaves. Rápido, eficaz e económico.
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
                                <span className="text-gray-400 text-xs">Serviço multimarca especializado</span>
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
                                        src="/images/programacao-comandos.webp"
                                        alt="Programação de Comandos em Portimão"
                                        className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
                                    />

                                    {/* Floating Badge 1 - Left */}
                                    <div className="absolute top-[20%] -left-4 bg-[#111111] p-3 rounded-xl border border-gray-700 shadow-xl animate-bounce-slow">
                                        <i className="ri-remote-control-2-fill text-2xl text-[#FDC800]"></i>
                                    </div>

                                    {/* Floating Badge 2 - Right */}
                                    <div className="absolute bottom-[20%] -right-4 bg-[#111111] p-3 rounded-xl border border-gray-700 shadow-xl animate-bounce-slow delay-700">
                                        <i className="ri-key-2-fill text-2xl text-[#FDC800]"></i>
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
                        <span className="text-segredo-yellow font-bold uppercase tracking-widest text-xs mb-2 block">Rapidez</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-segredo-black">Vantagens do serviço</h2>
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
                        <h2 className="text-3xl font-bold text-segredo-black mb-6">Precisa de um comando extra?</h2>
                        <p className="text-gray-600 leading-relaxed text-lg mb-6">
                            Perdeu o comando da garagem ou a chave do carro? O seu comando antigo está partido ou falha muitas vezes? Não precisa de pagar os preços elevados das marcas oficiais.
                        </p>
                        <p className="text-gray-600 leading-relaxed text-lg mb-6">
                            A <strong className="text-segredo-black">Portichaves</strong> dispõe de equipamento avançado para programar comandos e chaves de automóvel de quase todas as marcas e modelos.
                        </p>
                        <div className="bg-segredo-yellow/10 p-6 rounded-xl border-l-4 border-segredo-yellow">
                            <p className="font-bold text-segredo-black text-lg">Traga o seu comando original e fazemos a cópia na hora.</p>
                        </div>
                    </div>

                    {/* Grid of Sections */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
                        <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100">
                            <h3 className="text-2xl font-bold text-segredo-black mb-4">Comandos de Garagem</h3>
                            <p className="text-gray-600 mb-4">Soluções para todos os automatismos.</p>
                            <p className="text-gray-600 mb-6">
                                Compatibilidade com sistemas de código fixo e Rolling Code. Temos designs modernos, resistentes e compactos.
                            </p>
                            <ul className="space-y-2">
                                <li className="flex items-center gap-2"><i className="ri-check-line text-segredo-yellow font-bold"></i> Cópias 100% funcionais</li>
                                <li className="flex items-center gap-2"><i className="ri-check-line text-segredo-yellow font-bold"></i> Comandos multifunções (até 4 portões)</li>
                                <li className="flex items-center gap-2"><i className="ri-check-line text-segredo-yellow font-bold"></i> Programação no receptor se necessário</li>
                                <li className="flex items-center gap-2"><i className="ri-check-line text-segredo-yellow font-bold"></i> Marcas: Nice, BFT, Beninca, Ditec, etc.</li>
                            </ul>
                        </div>

                        <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100">
                            <h3 className="text-2xl font-bold text-segredo-black mb-4">Chaves Automóvel</h3>
                            <p className="text-gray-600 mb-6">
                                Tecnologia automóvel ao seu alcance.
                            </p>
                            <p className="text-gray-600 mb-6">
                                Duplicamos chaves codificadas (com chip imobilizador) e comandos de fecho central. Se a carcaça da sua chave está danificada, trocamos por uma nova mantendo a eletrónica original.
                            </p>
                            <p className="font-bold text-segredo-black">Poupe até 50% em relação à marca.</p>
                        </div>
                    </div>

                    {/* 24h & CTA */}
                    <div className="bg-[#111111] text-white p-12 rounded-3xl text-center relative overflow-hidden mb-16">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-segredo-yellow rounded-full blur-[100px] opacity-20 pointer-events-none"></div>
                        <div className="relative z-10">
                            <h3 className="text-3xl font-bold mb-4">Urgentemente precisa de uma chave?</h3>
                            <p className="text-gray-300 max-w-2xl mx-auto mb-8 text-lg">
                                Resolvemos o seu problema com rapidez e profissionalismo. Visite-nos ou contacte-nos.
                            </p>
                            <a href="tel:+351966054800" className="inline-block bg-[#FDC800] text-black font-bold uppercase tracking-widest px-10 py-4 rounded-full hover:bg-white transition-colors">
                                Ligar Agora
                            </a>
                        </div>
                    </div>

                    {/* Services List Tag Cloud */}
                    <div className="text-center">
                        <h4 className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-6">Serviços Disponíveis</h4>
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
                        <h2 className="text-3xl md:text-4xl font-bold text-segredo-black mb-4">Feedback dos Clientes</h2>
                        <p className="text-gray-600">Satisfação garantida em cada serviço</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { name: "Miguel Sousa", location: "Portimão", text: "Fiz a cópia da chave do meu BMW por metade do preço que me pediram na marca. Funciona impecável!" },
                            { name: "Restaurante O Cais", location: "Alvor", text: "Precisávamos de comandos extra para o portão do parque. Resolveram tudo em 10 minutos." },
                            { name: "Joana Dias", location: "Lagoa", text: "O meu comando da garagem tinha os botões estragados. Arranjaram a carcaça e ficou como novo." }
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
                        <p className="text-gray-600">Sobre programação de comandos e chaves</p>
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
