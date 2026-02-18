import { useEffect } from 'react';
import ServiceContactForm from '../../components/ServiceContactForm';

export default function PinturaPage() {
  useEffect(() => {
    document.title = 'Serviços de Pintura em Portimão | PORTICHAVES';

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Disponibilizamos serviços profissionais de pintura em Portimão, tanto para interiores como para exteriores.');
    } else {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = 'Disponibilizamos serviços profissionais de pintura em Portimão, tanto para interiores como para exteriores.';
      document.head.appendChild(meta);
    }
  }, []);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "PORTICHAVES - Serviços de Pintura",
    "description": "Serviços de pintura em Portimão. Pintura interior e exterior de casas, apartamentos, lojas e escritórios.",
    "url": "https://chaveiroserralheiro.pt/pintura",
    "telephone": "+351966054800",
    "email": "geral@chaveiroserralheiro.pt",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Portimão",
      "addressCountry": "PT"
    },
    "serviceType": "Pintura Interior e Exterior"
  };

  const faqs = [
    {
      question: "O orçamento inclui as tintas?",
      answer: "Sim, os nossos orçamentos podem incluir o fornecimento de todos os materiais (tintas, primários, plásticos de proteção), garantindo que utilizamos produtos de qualidade profissional (CIN, Robbialac, etc.)."
    },
    {
      question: "Quantas demãos são necessárias?",
      answer: "Normalmente aplicamos um primário e duas demãos de tinta para garantir uma cobertura perfeita e cor uniforme. Em cores fortes ou mudanças drásticas de tom, pode ser necessária uma demão extra."
    },
    {
      question: "Fazem reparação de fissuras?",
      answer: "Sim, antes de qualquer pintura, realizamos a preparação completa das paredes: abrimos as fissuras, aplicamos massa de enchimento e lixamos para garantir uma superfície lisa e sem imperfeições."
    },
    {
      question: "Protegem os móveis e chão?",
      answer: "Sim, o nosso serviço inclui o isolamento total do espaço. Cobrimos o chão, rodapés, portas, janelas e mobiliário com plásticos e fitas de proteção para evitar qualquer pingo ou sujidade."
    }
  ];

  return (
    <>
      <script type="application/ld+json">
        {JSON.stringify(structuredData)}
      </script>
      <div className="min-h-screen">
        <section className="relative h-[600px] md:h-[700px] overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="/images/Pintura_profissional_clean.webp"
              alt="Serviços de Pintura Profissional"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/40"></div>
          </div>

          <div className="relative z-10 h-full flex items-center">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto text-center">
                <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6 leading-tight px-4" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.5), 0 1px 5px rgba(0,0,0,0.3)' }}>
                  Serviços de Pintura <br className="hidden md:block" />
                  <span className="text-segredo-yellow relative inline-block">
                    em Portimão
                    <svg className="absolute w-full h-3 -bottom-1 left-0 text-segredo-yellow opacity-30" viewBox="0 0 100 10" preserveAspectRatio="none">
                      <path d="M0 5 Q 50 10 100 5 L 100 0 Q 50 5 0 0 Z" fill="currentColor" />
                    </svg>
                  </span>
                </h1>
                <p className="text-sm sm:text-base md:text-lg lg:text-xl text-white max-w-3xl mx-auto leading-relaxed mb-6 sm:mb-10 font-semibold px-4" style={{ textShadow: '0 1px 8px rgba(0,0,0,0.5), 0 1px 4px rgba(0,0,0,0.3)' }}>
                  Disponibilizamos serviços profissionais de pintura em Portimão, tanto para interiores como para exteriores, destinados a habitações, apartamentos, lojas, escritórios e condomínios.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4">
                  <a
                    href="https://wa.me/351966054800?text=Olá,%20gostaria%20de%20um%20orçamento%20para%20Serviços%20de%20Pintura"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 sm:px-8 py-3 sm:py-4 bg-white text-segredo-yellow rounded-lg font-bold hover:bg-gray-50 transition-all cursor-pointer whitespace-nowrap flex items-center justify-center gap-2 text-base sm:text-lg shadow-xl"
                  >
                    <i className="ri-whatsapp-line text-xl sm:text-2xl"></i>
                    <span className="hidden sm:inline">Solicitar Orçamento Grátis</span>
                    <span className="sm:hidden">Orçamento Grátis</span>
                  </a>
                  <a
                    href="tel:+351966054800"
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

        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="prose prose-lg max-w-none">
                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                  Disponibilizamos <strong>serviços profissionais</strong> de pintura em Portimão, tanto para interiores como para exteriores, destinados a habitações, apartamentos, lojas, escritórios e condomínios. Um bom trabalho de pintura melhora a estética, protege as superfícies e valoriza o imóvel.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                  Realizamos pintura de paredes, tetos, fachadas, estruturas metálicas e outros elementos, garantindo sempre uma preparação adequada das superfícies. Antes da pintura, procedemos à limpeza, correção de imperfeições, lixagem e aplicação de primários quando necessário, assegurando um acabamento uniforme e duradouro.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                  Os nossos serviços de pintura em Portimão utilizam materiais de qualidade e técnicas adequadas a cada tipo de superfície, respeitando o espaço do cliente e mantendo o local organizado durante todo o processo.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed mb-8">
                  Atuamos em toda a região de Portimão, cumprindo prazos e assegurando um serviço limpo, rigoroso e profissional. Se pretende renovar o aspeto do seu espaço com uma pintura bem executada, conte connosco para um resultado final de qualidade e confiança.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
                {[
                  {
                    icon: 'ri-home-4-line',
                    title: 'Pintura Interior',
                    desc: 'Pintura de paredes, tetos e interiores para habitações, apartamentos, lojas e escritórios. Utilizamos materiais de qualidade e técnicas adequadas para garantir um acabamento uniforme, limpo e duradouro que melhora a estética e protege as superfícies.'
                  },
                  {
                    icon: 'ri-building-line',
                    title: 'Pintura Exterior',
                    desc: 'Pintura de fachadas e exteriores com produtos resistentes às intempéries. Proteção e valorização do imóvel com acabamentos profissionais que resistem ao tempo e mantêm a aparência cuidada do exterior.'
                  },
                  {
                    icon: 'ri-paint-brush-line',
                    title: 'Preparação de Superfícies',
                    desc: 'Limpeza, correção de imperfeições, lixagem e aplicação de primários quando necessário. Uma preparação adequada é essencial para garantir um acabamento uniforme e duradouro, assegurando a qualidade final do trabalho.'
                  },
                  {
                    icon: 'ri-shield-check-line',
                    title: 'Acabamentos de Qualidade',
                    desc: 'Resultado uniforme e duradouro com materiais de qualidade e técnicas profissionais. Respeitamos o espaço do cliente, mantendo o local organizado durante todo o processo e garantindo um serviço limpo e rigoroso.'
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
              <p className="text-gray-600">Dúvidas sobre serviços de pintura</p>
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

        <ServiceContactForm />
      </div>
    </>
  );
}

