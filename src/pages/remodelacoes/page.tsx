import { useEffect } from 'react';
import ServiceContactForm from '../../components/ServiceContactForm';

export default function RemodelacoesPage() {
  useEffect(() => {
    document.title = 'Remodelações Gerais em Portimão | PORTICHAVES';

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Realizamos serviços profissionais de remodelações gerais em Portimão, ajudando a renovar, modernizar e valorizar espaços residenciais e comerciais.');
    } else {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = 'Realizamos serviços profissionais de remodelações gerais em Portimão, ajudando a renovar, modernizar e valorizar espaços residenciais e comerciais.';
      document.head.appendChild(meta);
    }
  }, []);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "PORTICHAVES - Remodelações Gerais",
    "description": "Remodelações gerais em Portimão. Execução de remodelações parciais ou completas em interiores e exteriores.",
    "url": "https://chaveiroserralheiro.pt/remodelacoes",
    "telephone": "+351966054800",
    "email": "geral@chaveiroserralheiro.pt",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Portimão",
      "addressCountry": "PT"
    },
    "serviceType": "Remodelações Gerais"
  };

  const faqs = [
    {
      question: "Fazem obras chave na mão?",
      answer: "Sim, gerimos todo o processo da obra, desde o projeto e demolições até aos acabamentos finais e limpezas. Coordenamos todas as equipas (pedreiros, canalizadores, eletricistas) para que não tenha de se preocupar com nada."
    },
    {
      question: "Dão garantia da obra?",
      answer: "Sim, todos os nossos trabalhos de remodelação têm garantia legal. Asseguramos a qualidade da execução e dos materiais aplicados, e estamos disponíveis para resolver qualquer questão pós-obra."
    },
    {
      question: "Quanto tempo demora uma remodelação completa?",
      answer: "O prazo depende da dimensão da obra. Uma remodelação de casa de banho pode demorar 1-2 semanas, enquanto uma remodelação total de apartamento pode levar 1 a 2 meses. Definimos um cronograma rigoroso no início."
    },
    {
      question: "É necessário licença para obras?",
      answer: "Para obras interiores que não alterem a estrutura do prédio ou a fachada, geralmente não é necessário licença camarária. No entanto, aconselhamos sempre sobre a legislação em vigor e regras de ruído do condomínio."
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
              src="/images/Remodelacao_em_Geral_clean (1).webp"
              alt="Remodelações Gerais Profissionais"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/40"></div>
          </div>

          <div className="relative z-10 h-full flex items-center">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto text-center">
                <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6 leading-tight px-4" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.5), 0 1px 5px rgba(0,0,0,0.3)' }}>
                  Remodelações Gerais <br className="hidden md:block" />
                  <span className="text-segredo-yellow relative inline-block">
                    em Portimão
                    <svg className="absolute w-full h-3 -bottom-1 left-0 text-segredo-yellow opacity-30" viewBox="0 0 100 10" preserveAspectRatio="none">
                      <path d="M0 5 Q 50 10 100 5 L 100 0 Q 50 5 0 0 Z" fill="currentColor" />
                    </svg>
                  </span>
                </h1>
                <p className="text-sm sm:text-base md:text-lg lg:text-xl text-white max-w-3xl mx-auto leading-relaxed mb-6 sm:mb-10 font-semibold px-4" style={{ textShadow: '0 1px 8px rgba(0,0,0,0.5), 0 1px 4px rgba(0,0,0,0.3)' }}>
                  Realizamos serviços profissionais de remodelações gerais em Portimão, ajudando a renovar, modernizar e valorizar espaços residenciais e comerciais.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4">
                  <a
                    href="https://wa.me/351966054800?text=Olá,%20gostaria%20de%20um%20orçamento%20para%20Remodelações%20Gerais"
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
                  Prestamos <strong>serviços profissionais</strong> de remodelações gerais em Portimão, ajudando a renovar, modernizar e valorizar espaços residenciais e comerciais. Executamos remodelações parciais ou completas, adaptadas às necessidades de cada cliente, sempre com foco na funcionalidade, qualidade e bom acabamento.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                  As remodelações podem incluir renovação de interiores, melhoria de espaços existentes, alterações estruturais simples e coordenação de diferentes trabalhos, como carpintaria, pintura, pavimento e eletricidade. A nossa equipa acompanha todo o processo, desde a avaliação inicial até à conclusão da obra.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                  O serviço de remodelações em Portimão é ideal para quem pretende atualizar casas, apartamentos, lojas ou escritórios, corrigir desgastes do tempo ou adaptar os espaços a novas necessidades. Trabalhamos de forma organizada, cumprindo prazos e reduzindo ao máximo os incómodos durante a execução.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed mb-8">
                  Atuamos em toda a região de Portimão, oferecendo soluções práticas, duradouras e ajustadas ao orçamento do cliente. Se procura uma empresa de confiança para remodelações gerais, conte connosco para transformar o seu espaço com profissionalismo e atenção ao detalhe.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
                {[
                  {
                    icon: 'ri-home-4-line',
                    title: 'Remodelação de Interiores',
                    desc: 'Renovação completa de espaços interiores, incluindo divisórias, pintura, pladur e instalações elétricas. Transformamos interiores com soluções modernas e funcionais, adaptadas às necessidades de cada cliente e espaço.'
                  },
                  {
                    icon: 'ri-building-line',
                    title: 'Remodelação de Exteriores',
                    desc: 'Melhoria de fachadas e espaços exteriores, incluindo pintura, reparação de estruturas metálicas e melhorias estéticas. Trabalhos que valorizam o imóvel e melhoram a sua apresentação exterior.'
                  },
                  {
                    icon: 'ri-tools-line',
                    title: 'Coordenação de Obras',
                    desc: 'Coordenação de diferentes trabalhos e especialidades, desde carpintaria e pintura até pavimentos e eletricidade. A nossa equipa acompanha todo o processo, garantindo organização e qualidade em cada etapa.'
                  },
                  {
                    icon: 'ri-time-line',
                    title: 'Cumprimento de Prazos',
                    desc: 'Trabalhos organizados e dentro do prazo estabelecido. Trabalhamos de forma eficiente, reduzindo ao máximo os incómodos durante a execução e garantindo a conclusão no tempo previsto.'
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
              <p className="text-gray-600">Dúvidas sobre remodelações</p>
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

