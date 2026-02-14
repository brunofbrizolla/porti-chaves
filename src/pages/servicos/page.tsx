import { Link } from 'react-router-dom';

export default function ServicosPage() {
  const services = [
    {
      id: 1,
      title: 'Abertura de Portas',
      description: 'Serviço de urgência 24h para abertura de portas trancadas ou batidas, sem danificar a porta ou a fechadura sempre que possível.',
      image: '/images/abertura-portas.jpg',
      benefits: [
        'Atendimento 24 horas/dia',
        'Chegada em 30 minutos',
        'Abertura sem danos',
        'Técnicos certificados'
      ],
      link: '/abertura-portas'
    },
    {
      id: 2,
      title: 'Mudança de Fechaduras',
      description: 'Substituição imediata de fechaduras e cilindros de todas as marcas. Aumente a segurança da sua casa com cilindros anti-gazua.',
      image: '/images/mudanca-fechaduras.jpg',
      benefits: [
        'Marcas de alta segurança',
        'Instalação imediata',
        'Garantia de serviço',
        'Várias opções de preço'
      ],
      link: '/mudanca-fechaduras'
    },
    {
      id: 3,
      title: 'Reparação de Fechaduras',
      description: 'Conserto especializado de fechaduras encravadas ou danificadas. Recuperamos a funcionalidade da sua fechadura.',
      image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      benefits: [
        'Diagnóstico gratuito',
        'Reparação na hora',
        'Poupança garantida',
        'Manutenção preventiva'
      ],
      link: '/reparacao-fechaduras'
    },
    {
      id: 4,
      title: 'Instalação de Mola',
      description: 'Instalação e afinação de molas de porta para condomínios e empresas. Garanta que a porta fecha sempre corretamente.',
      image: 'https://images.unsplash.com/photo-1595846519845-68e298c2edd8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      benefits: [
        'Molas certificadas',
        'Afinação precisa',
        'Ideal para condomínios',
        'Maior durabilidade'
      ],
      link: '/instalacao-mola'
    },
    {
      id: 5,
      title: 'Trincos Elétricos',
      description: 'Instalação e reparação de trincos elétricos para portões e portas de prédio. Automatize a entrada com segurança.',
      image: 'https://images.unsplash.com/photo-1558002038-1091a1661116?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      benefits: [
        'Compatível com intercomunicadores',
        'Alta resistência',
        'Instalação rápida',
        'Segurança eletrónica'
      ],
      link: '/trinco-eletricos'
    },
    {
      id: 6,
      title: 'Cilindros Porta Blindada',
      description: 'Upgrade de segurança para portas blindadas com cilindros de alta segurança anti-furo e anti-bumping.',
      image: 'https://images.unsplash.com/photo-1563453392212-326f5e854473?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      benefits: [
        'Proteção máxima',
        'Chaves incopiáveis',
        'Sistemas patenteados',
        'Resistência superior'
      ],
      link: '/cilindros-porta-blindada'
    }
  ];

  return (
    <div className="bg-white min-h-screen pt-20 font-sans text-gray-900">
      {/* Hero Section */}
      <section className="pt-24 pb-16 lg:pb-32 bg-gray-50 px-6 text-center">
        <div className="container mx-auto max-w-4xl">
          <span className="text-segredo-yellow font-bold uppercase tracking-widest text-xs mb-4 block">
            As Nossas Soluções
          </span>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-segredo-black leading-tight mb-8">
            Serviços Especializados
          </h1>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed">
            Oferecemos uma gama completa de serviços de serralharia e segurança para proteger o que é mais importante para si.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="pb-32 px-6">
        <div className="container mx-auto px-6 lg:px-12 -mt-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {services.map((service) => (
              <div key={service.id} className="group flex flex-col md:flex-row gap-8 items-start bg-white p-6 rounded-3xl hover:bg-gray-50 transition-colors duration-300">
                <div className="w-full md:w-48 h-48 flex-shrink-0 overflow-hidden rounded-2xl relative">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors"></div>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-segredo-black mb-3 group-hover:text-segredo-yellow transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-500 mb-6 leading-relaxed text-sm">
                    {service.description}
                  </p>
                  <ul className="space-y-2 mb-6">
                    {service.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-center gap-3 text-sm font-bold text-gray-700">
                        <span className="w-1.5 h-1.5 rounded-full bg-segredo-yellow"></span>
                        {benefit}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={service.link}
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-segredo-black border-b-2 border-transparent hover:border-segredo-yellow transition-all pb-1"
                  >
                    Ver Detalhes <i className="ri-arrow-right-line"></i>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-segredo-black text-white text-center px-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="container mx-auto relative z-10 max-w-3xl">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Precisa de um orçamento?
          </h2>
          <p className="text-xl text-gray-400 mb-10 mb-12">
            A nossa equipa está pronta para avaliar a sua situação e propor a melhor solução de segurança.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contato"
              className="inline-flex items-center justify-center gap-2 bg-segredo-yellow text-segredo-black px-10 py-5 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-white transition-all transform hover:-translate-y-1"
            >
              Pedir Orçamento Grátis
            </Link>
            <a
              href="tel:+351965715768"
              className="inline-flex items-center justify-center gap-2 bg-transparent border border-gray-700 text-white px-10 py-5 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-white hover:text-black hover:border-white transition-all transform hover:-translate-y-1"
            >
              <i className="ri-phone-line"></i>
              Ligar: 965 715 768
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
