import { useEffect } from 'react';
import ServiceContactForm from '../../components/ServiceContactForm';

export default function MoveisMedidaPage() {
    useEffect(() => {
        document.title = 'Móveis por Medida em Lisboa | Chaveiro Serralheiro';

        const metaDescription = document.querySelector('meta[name="description"]');
        if (metaDescription) {
            metaDescription.setAttribute('content', 'Fabrico de móveis por medida em Lisboa. Criamos cozinhas, roupeiros e mobiliário personalizado de alta qualidade.');
        } else {
            const meta = document.createElement('meta');
            meta.name = 'description';
            meta.content = 'Fabrico de móveis por medida em Lisboa. Criamos cozinhas, roupeiros e mobiliário personalizado de alta qualidade.';
            document.head.appendChild(meta);
        }
    }, []);

    const structuredData = {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "name": "Chaveiro Serralheiro - Móveis por Medida",
        "description": "Carpintaria de móveis por medida. Cozinhas, roupeiros, estantes e mobiliário de casa de banho.",
        "url": "https://chaveiroserralheiro.pt/moveis-medida",
        "telephone": "+351965715768",
        "email": "geral@chaveiroserralheiro.pt",
        "address": {
            "@type": "PostalAddress",
            "addressLocality": "Lisboa",
            "addressCountry": "PT"
        },
        "serviceType": "Carpintaria, Mobiliário"
    };

    const faqs = [
        {
            question: "Fazem orçamento gratuito?",
            answer: "Sim, o primeiro orçamento é gratuito. Podemos dar uma estimativa com base nas suas medidas aproximadas ou agendar uma visita para medição exata e aconselhamento técnico."
        },
        {
            question: "Que tipo de materiais utilizam?",
            answer: "Trabalhamos com uma vasta gama de materiais, desde madeiras maciças a melaminas, MDF lacado e termolaminados de alta resistência, sempre com ferragens de qualidade (dobradiças e corrediças com amortecimento)."
        },
        {
            question: "Desenham o projeto 3D?",
            answer: "Sim, para cozinhas e roupeiros maiores, podemos apresentar um esboço ou projeto 3D para que visualize o resultado final antes de avançarmos para a produção."
        },
        {
            question: "Qual o prazo de entrega?",
            answer: "O prazo varia consoante a complexidade do projeto e os materiais escolhidos. Normalmente, situa-se entre 3 a 6 semanas após a adjudicação final e retificação de medidas."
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
                            src="/images/Moveis_por_Medida_horizontal.webp"
                            alt="Móveis por Medida"
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/40"></div>
                    </div>

                    <div className="relative z-10 h-full flex items-center">
                        <div className="container mx-auto px-4">
                            <div className="max-w-4xl mx-auto text-center">
                                <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6 leading-tight px-4" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.5), 0 1px 5px rgba(0,0,0,0.3)' }}>
                                    Móveis por Medida <br className="hidden md:block" />
                                    <span className="text-segredo-yellow relative inline-block">
                                        em Lisboa
                                        <svg className="absolute w-full h-3 -bottom-1 left-0 text-segredo-yellow opacity-30" viewBox="0 0 100 10" preserveAspectRatio="none">
                                            <path d="M0 5 Q 50 10 100 5 L 100 0 Q 50 5 0 0 Z" fill="currentColor" />
                                        </svg>
                                    </span>
                                </h1>
                                <p className="text-sm sm:text-base md:text-lg lg:text-xl text-white max-w-3xl mx-auto leading-relaxed mb-6 sm:mb-10 font-semibold px-4" style={{ textShadow: '0 1px 8px rgba(0,0,0,0.5), 0 1px 4px rgba(0,0,0,0.3)' }}>
                                    Peças únicas e funcionais desenhadas para o seu espaço. Materializamos as suas ideias com qualidade e precisão.
                                </p>
                                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4">
                                    <a
                                        href="https://wa.me/351965715768?text=Olá,%20gostaria%20de%20um%20orçamento%20para%20Móveis%20por%20Medida"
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
                                    Na <strong>Chaveiro Serralheiro</strong>, acreditamos que cada casa é única e merece mobiliário que se adapte perfeitamente ao seu espaço e estilo de vida. Projetamos e fabricamos móveis por medida que combinam funcionalidade, design e durabilidade.
                                </p>
                                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                                    Desde o aproveitamento de espaços difíceis até à criação da cozinha dos seus sonhos, a nossa equipa trabalha consigo para criar soluções personalizadas. Utilizamos uma vasta gama de materiais, acabamentos e acessórios para garantir que o resultado final seja exatamente o que imaginou.
                                </p>
                                <p className="text-lg text-gray-700 leading-relaxed mb-8">
                                    Invista em mobiliário exclusivo que valoriza o seu imóvel e maximiza o conforto do seu lar.
                                </p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
                                {[
                                    {
                                        icon: 'ri-layout-4-line',
                                        title: 'Cozinhas por Medida',
                                        desc: 'Cozinhas funcionais e elegantes, desenhadas ao milímetro para otimizar o seu espaço. Variedade de materiais, tampos e acessórios organizadores.'
                                    },
                                    {
                                        icon: 'ri-t-shirt-line',
                                        title: 'Roupeiros e Closets',
                                        desc: 'Roupeiros embutidos que aproveitam todo o pé-direito e profundidade disponível. Interiores personalizados com gavetas, varões e prateleiras à sua medida.'
                                    },
                                    {
                                        icon: 'ri-book-open-line',
                                        title: 'Estantes e Móveis de Sala',
                                        desc: 'Estantes modernas, móveis de TV e aparadores criados para complementar a decoração da sua sala. Soluções de arrumação inteligentes e design contemporâneo.'
                                    },
                                    {
                                        icon: 'ri-drop-line',
                                        title: 'Mobiliário de WC',
                                        desc: 'Móveis de casa de banho resistentes à humidade e desenhados para maximizar o espaço. Lavatórios encastrados, armários suspensos e espelhos.'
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
                            <p className="text-gray-600">Dúvidas sobre móveis por medida</p>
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

