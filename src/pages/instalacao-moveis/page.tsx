import { useEffect } from 'react';
import ServiceContactForm from '../../components/ServiceContactForm';

export default function InstalacaoMoveisPage() {
    useEffect(() => {
        document.title = 'Instalação de Móveis em Lisboa | Chaveiro Serralheiro';

        const metaDescription = document.querySelector('meta[name="description"]');
        if (metaDescription) {
            metaDescription.setAttribute('content', 'Serviço profissional de instalação e montagem de móveis em Lisboa. Montamos todo o tipo de mobília, cozinhas e roupeiros.');
        } else {
            const meta = document.createElement('meta');
            meta.name = 'description';
            meta.content = 'Serviço profissional de instalação e montagem de móveis em Lisboa. Montamos todo o tipo de mobília, cozinhas e roupeiros.';
            document.head.appendChild(meta);
        }
    }, []);

    const structuredData = {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "name": "Chaveiro Serralheiro - Instalação de Móveis",
        "description": "Montagem e instalação de móveis em Lisboa. IKEA, Leroy Merlin, e mobiliário personalizado.",
        "url": "https://chaveiroserralheiro.pt/instalacao-moveis",
        "telephone": "+351965715768",
        "email": "geral@chaveiroserralheiro.pt",
        "address": {
            "@type": "PostalAddress",
            "addressLocality": "Lisboa",
            "addressCountry": "PT"
        },
        "serviceType": "Instalação de Móveis"
    };

    const faqs = [
        {
            question: "Montam móveis de qualquer marca?",
            answer: "Sim, montamos móveis de todas as marcas e lojas, como IKEA, Leroy Merlin, Conforama, JOM, entre outras. Também montamos mobiliário antigo ou feito por medida."
        },
        {
            question: "Fazem fixação à parede?",
            answer: "Sim, sempre que necessário ou recomendado pelo fabricante, realizamos a fixação segura dos móveis à parede para evitar tombamento, garantindo a segurança de crianças e animais."
        },
        {
            question: "O serviço inclui desmontagem?",
            answer: "Sim, também realizamos a desmontagem de móveis para mudanças ou remodelações. Se necessário, podemos desmontar numa divisão e voltar a montar noutra."
        },
        {
            question: "Trazem as ferramentas necessárias?",
            answer: "Sim, os nossos técnicos levam todas as ferramentas profissionais necessárias para uma montagem rápida e limpa, para que não tenha de se preocupar com nada."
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
                            src="/images/Instação  de moveis.jpeg"
                            alt="Instalação de Móveis"
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/40"></div>
                    </div>

                    <div className="relative z-10 h-full flex items-center">
                        <div className="container mx-auto px-4">
                            <div className="max-w-4xl mx-auto text-center">
                                <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6 leading-tight px-4" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.5), 0 1px 5px rgba(0,0,0,0.3)' }}>
                                    Instalação de Móveis <br className="hidden md:block" />
                                    <span className="text-segredo-yellow relative inline-block">
                                        em Lisboa
                                        <svg className="absolute w-full h-3 -bottom-1 left-0 text-segredo-yellow opacity-30" viewBox="0 0 100 10" preserveAspectRatio="none">
                                            <path d="M0 5 Q 50 10 100 5 L 100 0 Q 50 5 0 0 Z" fill="currentColor" />
                                        </svg>
                                    </span>
                                </h1>
                                <p className="text-sm sm:text-base md:text-lg lg:text-xl text-white max-w-3xl mx-auto leading-relaxed mb-6 sm:mb-10 font-semibold px-4" style={{ textShadow: '0 1px 8px rgba(0,0,0,0.5), 0 1px 4px rgba(0,0,0,0.3)' }}>
                                    Montagem rápida, segura e profissional de todo o tipo de mobiliário. Deixe o trabalho pesado para a nossa equipa.
                                </p>
                                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4">
                                    <a
                                        href="https://wa.me/351965715768?text=Olá,%20gostaria%20de%20agendar%20uma%20Instalação%20de%20Móveis"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="px-6 sm:px-8 py-3 sm:py-4 bg-white text-segredo-yellow rounded-lg font-bold hover:bg-gray-50 transition-all cursor-pointer whitespace-nowrap flex items-center justify-center gap-2 text-base sm:text-lg shadow-xl"
                                    >
                                        <i className="ri-whatsapp-line text-xl sm:text-2xl"></i>
                                        <span className="hidden sm:inline">Agendar Montagem</span>
                                        <span className="sm:hidden">Agendar</span>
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
                                    Comprou móveis novos e precisa de ajuda para os montar? A <strong>Chaveiro Serralheiro</strong> oferece um serviço de instalação de móveis profissional e eficiente em Lisboa. Montamos mobília de todas as marcas (IKEA, Leroy Merlin, Conforama, etc.) e também mobiliário feito por medida.
                                </p>
                                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                                    Garantimos que os seus móveis ficam corretamente nivelados, fixos e seguros, prolongando a sua vida útil e evitando danos durante a montagem.
                                </p>
                                <p className="text-lg text-gray-700 leading-relaxed mb-8">
                                    Além da montagem, também realizamos desmontagem de mobiliário para mudanças ou reorganização de espaços.
                                </p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
                                {[
                                    {
                                        icon: 'ri-tools-fill',
                                        title: 'Montagem de Kit',
                                        desc: 'Especialistas em montar móveis em kit de todas as grandes superfícies (IKEA, Leroy Merlin, JOM, etc.). Roupeiros, camas, cómodas, mesas e muito mais.'
                                    },
                                    {
                                        icon: 'ri-restaurant-line',
                                        title: 'Instalação de Cozinhas',
                                        desc: 'Montagem completa de armários de cozinha, bancadas e fixação de módulos suspensos. Garantimos o alinhamento perfeito de portas e gavetas.'
                                    },
                                    {
                                        icon: 'ri-shirt-line',
                                        title: 'Roupeiros e Closets',
                                        desc: 'Instalação de roupeiros embutidos ou modulares. Otimização do espaço interior e montagem segura de portas de correr ou bater.'
                                    },
                                    {
                                        icon: 'ri-drag-move-line',
                                        title: 'Desmontagem e Remontagem',
                                        desc: 'Vai mudar de casa? Desmontamos os seus móveis com cuidado e voltamos a montá-los no novo local, garantindo que mantêm a sua estabilidade.'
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
                            <p className="text-gray-600">Dúvidas sobre a montagem de móveis</p>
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

