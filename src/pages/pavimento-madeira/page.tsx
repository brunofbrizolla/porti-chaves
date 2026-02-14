import { useEffect } from 'react';
import ServiceContactForm from '../../components/ServiceContactForm';

export default function PavimentoMadeiraPage() {
    useEffect(() => {
        document.title = 'Pavimento em Madeira em Lisboa | Chaveiro Serralheiro';

        const metaDescription = document.querySelector('meta[name="description"]');
        if (metaDescription) {
            metaDescription.setAttribute('content', 'Somos especialistas em instalação e reparação de pavimento em madeira, flutuante e deck em Lisboa. Qualidade e acabamentos de excelência.');
        } else {
            const meta = document.createElement('meta');
            meta.name = 'description';
            meta.content = 'Somos especialistas em instalação e reparação de pavimento em madeira, flutuante e deck em Lisboa. Qualidade e acabamentos de excelência.';
            document.head.appendChild(meta);
        }
    }, []);

    const structuredData = {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "name": "Chaveiro Serralheiro - Pavimento em Madeira",
        "description": "Serviços de instalação de pavimento em madeira em Lisboa. Flutuante, parquet, deck e madeira maciça.",
        "url": "https://chaveiroserralheiro.pt/pavimento-madeira",
        "telephone": "+351965715768",
        "email": "geral@chaveiroserralheiro.pt",
        "address": {
            "@type": "PostalAddress",
            "addressLocality": "Lisboa",
            "addressCountry": "PT"
        },
        "serviceType": "Carpintaria, Pavimentos"
    };

    const faqs = [
        {
            question: "Qual a durabilidade do pavimento flutuante?",
            answer: "Depende da classe de uso (AC4, AC5), mas um bom pavimento flutuante pode durar entre 15 a 25 anos com os cuidados adequados. É resistente a riscos e desgaste diário."
        },
        {
            question: "Fazem afaguamento de tacos antigos?",
            answer: "Sim, realizamos o restauro completo de pavimentos de madeira maciça e tacos. O serviço inclui afaguamento (lixagem), betumagem de juntas e envernizamento (mate, acetinado ou brilho)."
        },
        {
            question: "Podem instalar pavimento sobre cerâmica?",
            answer: "Sim, na maioria dos casos é possível aplicar pavimento flutuante diretamente sobre a cerâmica existente, desde que esta esteja nivelada e fixa. Colocamos sempre uma tela de isolamento acústico e térmico."
        },
        {
            question: "O deck precisa de manutenção?",
            answer: "Sim, o deck de madeira natural requer uma manutenção anual (aplicação de óleo) para manter a cor e hidratação. Já o deck compósito tem uma manutenção muito reduzida, bastando a limpeza regular."
        }
    ];

    return (
        <>
            <script type="application/ld+json">
                {JSON.stringify(structuredData)}
            </script>
            <div className="min-h-screen">
                {/* Hero Section */}
                <section className="relative h-[600px] md:h-[700px] overflow-hidden">
                    <div className="absolute inset-0">
                        <img
                            src="/images/Pavimento_em_Madeira_horizontal.webp"
                            alt="Instalação de Pavimento em Madeira"
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/40"></div>
                    </div>

                    <div className="relative z-10 h-full flex items-center">
                        <div className="container mx-auto px-4">
                            <div className="max-w-4xl mx-auto text-center">
                                <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6 leading-tight px-4" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.5), 0 1px 5px rgba(0,0,0,0.3)' }}>
                                    Pavimento em Madeira <br className="hidden md:block" />
                                    <span className="text-segredo-yellow relative inline-block">
                                        em Lisboa
                                        <svg className="absolute w-full h-3 -bottom-1 left-0 text-segredo-yellow opacity-30" viewBox="0 0 100 10" preserveAspectRatio="none">
                                            <path d="M0 5 Q 50 10 100 5 L 100 0 Q 50 5 0 0 Z" fill="currentColor" />
                                        </svg>
                                    </span>
                                </h1>
                                <p className="text-sm sm:text-base md:text-lg lg:text-xl text-white max-w-3xl mx-auto leading-relaxed mb-6 sm:mb-10 font-semibold px-4" style={{ textShadow: '0 1px 8px rgba(0,0,0,0.5), 0 1px 4px rgba(0,0,0,0.3)' }}>
                                    Transformamos o seu espaço com a beleza e conforto da madeira. Especialistas em instalação de chão flutuante, parquet e deck.
                                </p>
                                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4">
                                    <a
                                        href="https://wa.me/351965715768?text=Olá,%20gostaria%20de%20um%20orçamento%20para%20Pavimento%20em%20Madeira"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="px-6 sm:px-8 py-3 sm:py-4 bg-white text-segredo-yellow rounded-lg font-bold hover:bg-gray-50 transition-all cursor-pointer whitespace-nowrap flex items-center justify-center gap-2 text-base sm:text-lg shadow-xl"
                                    >
                                        <i className="ri-whatsapp-line text-xl sm:text-2xl"></i>
                                        <span className="hidden sm:inline">Solicitar Orçamento Grátis</span>
                                        <span className="sm:hidden">Orçamento Grátis</span>
                                    </a>
                                    <a
                                        href="tel:+351965715768"
                                        className="px-6 sm:px-8 py-3 sm:py-4 bg-white/10 backdrop-blur-sm text-white rounded-lg font-bold hover:bg-white/20 transition-all cursor-pointer whitespace-nowrap flex items-center justify-center gap-2 border-2 border-white/30 text-base sm:text-lg"
                                    >
                                        <i className="ri-phone-line text-xl sm:text-2xl"></i>
                                        Ligar Agora
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Content Section */}
                <section className="py-20 bg-white">
                    <div className="container mx-auto px-4">
                        <div className="max-w-4xl mx-auto">
                            <div className="prose prose-lg max-w-none">
                                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                                    Na <strong>Chaveiro Serralheiro</strong>, somos apaixonados por madeira e pelo conforto que ela proporciona a qualquer ambiente. Oferecemos serviços especializados de instalação e reparação de pavimentos em madeira em toda a região de Lisboa.
                                </p>
                                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                                    Seja pavimento flutuante, madeira maciça, parquet ou deck exterior, garantimos uma aplicação perfeita e acabamentos de alta qualidade. Trabalhamos com as melhores marcas e materiais para assegurar durabilidade e resistência.
                                </p>
                                <p className="text-lg text-gray-700 leading-relaxed mb-8">
                                    O nosso serviço inclui aconselhamento técnico para ajudar a escolher a melhor opção para o seu espaço, considerando estética, tráfego e orçamento.
                                </p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
                                {[
                                    {
                                        icon: 'ri-stack-line',
                                        title: 'Pavimento Flutuante',
                                        desc: 'Instalação rápida e eficiente de pavimento flutuante laminado ou vinílico. Uma solução versátil, resistente e com vasta gama de acabamentos decorativos.'
                                    },
                                    {
                                        icon: 'ri-home-8-line',
                                        title: 'Madeira Maciça',
                                        desc: 'Aplicação de soalho em madeira maciça para um acabamento nobre, intemporal e de grande durabilidade. Tratamento e envernizamento incluídos.'
                                    },
                                    {
                                        icon: 'ri-layout-grid-line',
                                        title: 'Parquet e Tacos',
                                        desc: 'Restauro e aplicação de parquet e tacos de madeira. Recuperamos a beleza original do seu chão antigo ou instalamos novos padrões clássicos.'
                                    },
                                    {
                                        icon: 'ri-sun-line',
                                        title: 'Deck Exterior',
                                        desc: 'Instalação de deck em madeira natural ou compósito para terraços, varandas e zonas de piscina. Soluções resistentes às intempéries e de baixa manutenção.'
                                    }
                                ].map((item, i) => (
                                    <div key={i} className="bg-gray-50 border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
                                        <div className="w-16 h-16 flex items-center justify-center bg-gradient-to-br from-segredo-yellow to-segredo-yellow-hover rounded-full mb-4">
                                            <i className={`${item.icon} text-3xl text-white`}></i>
                                        </div>
                                        <h4 className="text-xl font-bold text-[#0F172A] mb-3">{item.title}</h4>
                                        <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* FAQ Section */}
                <section className="py-20 bg-gray-50">
                    <div className="container mx-auto px-4 max-w-4xl">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl font-bold text-[#0F172A] mb-4">Perguntas Frequentes</h2>
                            <p className="text-gray-600">Dúvidas sobre pavimento em madeira</p>
                        </div>
                        <div className="space-y-4">
                            {faqs.map((faq, index) => (
                                <details key={index} className="group bg-white rounded-xl border border-gray-200 open:border-segredo-yellow transition-all duration-300 shadow-sm">
                                    <summary className="flex items-center justify-between p-6 cursor-pointer list-none font-bold text-lg text-[#0F172A] hover:text-segredo-yellow transition-colors">
                                        {faq.question}
                                        <span className="transform group-open:rotate-180 transition-transform duration-300 text-segredo-yellow">
                                            <i className="ri-arrow-down-s-line text-2xl"></i>
                                        </span>
                                    </summary>
                                    <div className="px-6 pb-6 text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
                                        {faq.answer}
                                    </div>
                                </details>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <ServiceContactForm />
            </div>
        </>
    );
}
