import { useEffect } from 'react';
import ServiceContactForm from '../../components/ServiceContactForm';

export default function PavimentacaoCeramicaPage() {
    useEffect(() => {
        document.title = 'Pavimentação Cerâmica em Lisboa | Chaveiro Serralheiro';

        const metaDescription = document.querySelector('meta[name="description"]');
        if (metaDescription) {
            metaDescription.setAttribute('content', 'Serviços de pavimentação cerâmica em Lisboa. Instalação de azulejos, mosaicos e pisos cerâmicos para interiores e exteriores.');
        } else {
            const meta = document.createElement('meta');
            meta.name = 'description';
            meta.content = 'Serviços de pavimentação cerâmica em Lisboa. Instalação de azulejos, mosaicos e pisos cerâmicos para interiores e exteriores.';
            document.head.appendChild(meta);
        }
    }, []);

    const structuredData = {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "name": "Chaveiro Serralheiro - Pavimentação Cerâmica",
        "description": "Instalação profissional de pavimentos cerâmicos e azulejos em Lisboa.",
        "url": "https://chaveiroserralheiro.pt/pavimentacao-ceramica",
        "telephone": "+351965715768",
        "email": "geral@chaveiroserralheiro.pt",
        "address": {
            "@type": "PostalAddress",
            "addressLocality": "Lisboa",
            "addressCountry": "PT"
        },
        "serviceType": "Construção, Pavimentos"
    };

    const faqs = [
        {
            question: "Fazem remoção do chão antigo?",
            answer: "Sim, realizamos o serviço completo: remoção do pavimento existente, remoção de entulho, regularização da base (betonilha) e aplicação do novo revestimento cerâmico."
        },
        {
            question: "Aplicam qualquer tipo de cerâmica?",
            answer: "Sim, temos experiência na aplicação de todo o tipo de cerâmicas: grés porcelânico, pastilha, azulejo retificado, mosaico hidráulico e pedras naturais, tanto em interiores como exteriores."
        },
        {
            question: "O orçamento inclui o material?",
            answer: "O orçamento de mão-de-obra é separado. Podemos fornecer os materiais de colagem (cimento-cola, betume), mas a cerâmica é habitualmente escolhida e comprada pelo cliente. Podemos, no entanto, aconselhar fornecedores."
        },
        {
            question: "Quanto tempo demora a secar?",
            answer: "Após a aplicação, o chão não deve ser pisado durante pelo menos 24 horas. A secagem total das colas e betumes pode demorar um pouco mais, dependendo da humidade e temperatura."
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
                            src="/images/Pavimentacao_Ceramica_clean.webp"
                            alt="Pavimentação Cerâmica"
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/40"></div>
                    </div>

                    <div className="relative z-10 h-full flex items-center">
                        <div className="container mx-auto px-4">
                            <div className="max-w-4xl mx-auto text-center">
                                <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6 leading-tight px-4" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.5), 0 1px 5px rgba(0,0,0,0.3)' }}>
                                    Pavimentação Cerâmica <br className="hidden md:block" />
                                    <span className="text-segredo-yellow relative inline-block">
                                        em Lisboa
                                        <svg className="absolute w-full h-3 -bottom-1 left-0 text-segredo-yellow opacity-30" viewBox="0 0 100 10" preserveAspectRatio="none">
                                            <path d="M0 5 Q 50 10 100 5 L 100 0 Q 50 5 0 0 Z" fill="currentColor" />
                                        </svg>
                                    </span>
                                </h1>
                                <p className="text-sm sm:text-base md:text-lg lg:text-xl text-white max-w-3xl mx-auto leading-relaxed mb-6 sm:mb-10 font-semibold px-4" style={{ textShadow: '0 1px 8px rgba(0,0,0,0.5), 0 1px 4px rgba(0,0,0,0.3)' }}>
                                    Soluções duráveis e elegantes em cerâmica e mosaico para a sua casa ou empresa. Garantimos acabamentos perfeitos.
                                </p>
                                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4">
                                    <a
                                        href="https://wa.me/351965715768?text=Olá,%20gostaria%20de%20um%20orçamento%20para%20Pavimentação%20Cerâmica"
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
                                    A <strong>Chaveiro Serralheiro</strong> oferece serviços completos de pavimentação cerâmica e revestimento de paredes. A cerâmica é uma escolha ideal para cozinhas, casas de banho e áreas de tráfego intenso, combinando durabilidade com facilidade de limpeza.
                                </p>
                                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                                    Realizamos a aplicação de todo o tipo de ladrilhos, azulejos e mosaicos, garantindo o nivelamento perfeito e juntas uniformes. A nossa equipa tem experiência em trabalhar com diversos formatos e padrões, desde os clássicos aos mais modernos.
                                </p>
                                <p className="text-lg text-gray-700 leading-relaxed mb-8">
                                    Transformamos os seus espaços com revestimentos que valorizam o imóvel e resistem ao teste do tempo.
                                </p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
                                {[
                                    {
                                        icon: 'ri-home-gear-line',
                                        title: 'Cozinhas e Casas de Banho',
                                        desc: 'Revestimento completo de cozinhas e casas de banho. Aplicação de azulejos e pavimento cerâmico com impermeabilização adequada e acabamentos de precisão.'
                                    },
                                    {
                                        icon: 'ri-layout-masonry-line',
                                        title: 'Mosaicos e Ladrilhos',
                                        desc: 'Assentamento de mosaicos e ladrilhos em salas, corredores e varandas. Trabalhamos com grandes formatos, retificados, hidráulicos e rústicos.'
                                    },
                                    {
                                        icon: 'ri-building-2-line',
                                        title: 'Pavimentos Exteriores',
                                        desc: 'Pavimentação de pátios, terraços e zonas de acesso com cerâmica antiderrapante e resistente ao gelo. Soluções seguras e estéticas para o exterior da sua casa.'
                                    },
                                    {
                                        icon: 'ri-loop-right-line',
                                        title: 'Remoção e Substituição',
                                        desc: 'Serviço de renovação de pavimentos antigos. Removemos o chão existente e preparamos a base para a nova aplicação, minimizando o entulho e a poeira.'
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
                            <p className="text-gray-600">Dúvidas sobre pavimentação</p>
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

