import { Link } from 'react-router-dom';
import { useEffect } from 'react';

export default function SobrePage() {
  useEffect(() => {
    document.title = 'Sobre Nós | PORTICHAVES - 24h em Portimão';
  }, []);

  const values = [
    {
      icon: 'ri-time-line',
      title: 'Rapidez',
      description: 'Atendimento urgente 24h. Chegamos ao local em 30 minutos na região de Portimão.'
    },
    {
      icon: 'ri-shield-check-line',
      title: 'Confiança',
      description: 'Preços transparentes, orçamentos claros e técnicos credenciados.'
    },
    {
      icon: 'ri-tools-line',
      title: 'Profissionalismo',
      description: 'Equipamentos modernos para abertura sem danos e materiais de alta segurança.'
    }
  ];

  return (
    <div className="bg-white min-h-screen pt-20 font-sans text-gray-900">
      {/* Hero Section */}
      <section className="pt-24 pb-16 lg:pb-32 bg-gray-50 px-6 text-center">
        <div className="container mx-auto max-w-4xl">
          <span className="text-segredo-yellow font-bold uppercase tracking-widest text-xs mb-4 block">
            Quem Somos
          </span>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-segredo-black leading-tight mb-8">
            Segurança & Confiança
          </h1>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed">
            A PORTICHAVES presta serviços profissionais de serralharia e segurança, atendendo toda a região de Portimão com rapidez e eficiência.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 px-6">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <div className="absolute top-0 right-0 w-64 h-64 bg-segredo-yellow/10 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
              <div className="relative z-10 text-8xl font-bold text-segredo-black opacity-5">01</div>
              <h2 className="text-4xl md:text-5xl font-bold text-segredo-black mb-6 relative z-10 -mt-8">
                A Nossa História
              </h2>
              <div className="w-20 h-1 bg-segredo-yellow mb-8"></div>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                A PORTICHAVES nasceu da vontade de oferecer um serviço de excelência em segurança residencial e comercial em Portimão.
                Com anos de experiência e formação técnica especializada, tornámo-nos uma referência na abertura de portas e instalação de fechaduras de alta segurança.
              </p>
              <div className="bg-gray-50 p-6 rounded-l-4 border-l-4 border-segredo-yellow italic text-gray-700">
                "A sua segurança é a nossa prioridade. Estamos disponíveis 24 horas por dia para garantir que nunca fica trancado fora de casa."
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-segredo-black text-white px-6">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <span className="text-segredo-yellow font-bold uppercase tracking-widest text-xs mb-4 block">
              O Que Nos Move
            </span>
            <h2 className="text-4xl font-bold">Os Nossos Valores</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white/5 border border-white/10 p-10 rounded-2xl hover:bg-white/10 transition-colors duration-300">
                <div className="w-16 h-16 bg-segredo-yellow/20 rounded-full flex items-center justify-center text-segredo-yellow text-3xl mb-6">
                  <i className={value.icon}></i>
                </div>
                <h3 className="text-2xl font-bold mb-4">{value.title}</h3>
                <p className="text-gray-400 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gray-50 text-center px-6">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-4xl md:text-5xl font-bold text-segredo-black mb-8">
            Pronto para trabalhar connosco?
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/351966054800"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-segredo-yellow text-segredo-black px-10 py-5 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-black hover:text-white transition-all shadow-lg"
            >
              <i className="ri-whatsapp-line text-lg"></i>
              Falar no WhatsApp
            </a>
            <Link
              to="/contato"
              className="inline-flex items-center justify-center gap-2 bg-white text-segredo-black border border-gray-200 px-10 py-5 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-gray-100 transition-all shadow-sm"
            >
              Contactar por Email
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
