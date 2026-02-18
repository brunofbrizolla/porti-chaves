import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;
  const isServicesActive = () => {
    const servicePaths = [
      '/abertura-portas',
      '/mudanca-fechaduras',
      '/reparacao-fechaduras',
      '/instalacao-mola',
      '/trinco-eletricos',
      '/cilindros-porta-blindada',
      '/servicos'
    ];
    return servicePaths.includes(location.pathname);
  };

  const serviceLinks = [
    { path: '/abertura-portas', label: 'Abertura de Portas' },
    { path: '/mudanca-fechaduras', label: 'Troca de Fechaduras' },
    { path: '/reparacao-fechaduras', label: 'Reparação de Fechaduras' },
    { path: '/abertura-carros', label: 'Abertura de Carros' },
    { path: '/programacao-comandos', label: 'Programação de Comandos' },
    { path: '/cilindros-porta-blindada', label: 'Porta Blindada' },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 bg-[#0F0F0F]/95 backdrop-blur-md shadow-sm z-50 transition-all duration-300 border-b border-white/10">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between h-14">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="relative w-12 h-12 transition-transform duration-300 group-hover:scale-105">
                <div className="absolute inset-0 bg-segredo-yellow rounded-full blur-md opacity-20 group-hover:opacity-40 transition-opacity"></div>
                <img
                  src="/images/logo/PTC_logo_hd.webp"
                  alt="Portichaves Logo"
                  className="w-full h-full object-contain relative z-10"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-sans font-black tracking-tighter text-white leading-none italic">
                  PORTI<span className="text-segredo-yellow">CHAVES</span>
                </span>
                <span className="text-[0.6rem] font-sans font-bold tracking-[0.3em] text-gray-400 uppercase ml-0.5">
                  SEGURANÇA 24H
                </span>
              </div>
            </Link>

            <nav className="hidden lg:flex items-center gap-10">
              <Link
                to="/"
                className={`text-xs font-bold tracking-widest uppercase transition-colors cursor-pointer whitespace-nowrap ${isActive('/') ? 'text-segredo-yellow' : 'text-white hover:text-segredo-yellow'
                  }`}
              >
                Home
              </Link>

              {/* Dropdown de Serviços */}
              <div className="relative group">
                <button
                  className={`flex items-center gap-1 text-xs font-bold tracking-widest uppercase transition-colors cursor-pointer whitespace-nowrap ${isServicesActive() ? 'text-segredo-yellow' : 'text-white hover:text-segredo-yellow'
                    }`}
                >
                  Serviços <i className="ri-arrow-down-s-line transition-transform group-hover:rotate-180"></i>
                </button>

                <div className="absolute top-full left-0 w-72 bg-white shadow-xl rounded-sm py-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 border-t-4 border-segredo-yellow">

                  {serviceLinks.map((service) => (
                    <Link
                      key={service.path}
                      to={service.path}
                      className={`block px-6 py-3 text-sm hover:bg-gray-50 hover:text-segredo-yellow transition-colors font-medium border-b border-gray-50 last:border-0 ${isActive(service.path) ? 'text-segredo-yellow bg-gray-50' : 'text-gray-600'
                        }`}
                    >
                      {service.label}
                    </Link>
                  ))}
                </div>
              </div>



              <Link
                to="/blog"
                className={`text-xs font-bold tracking-widest uppercase transition-colors cursor-pointer whitespace-nowrap ${isActive('/blog') ? 'text-segredo-yellow' : 'text-white hover:text-segredo-yellow'
                  }`}
              >
                Blog
              </Link>

              <Link
                to="/sobre"
                className={`text-xs font-bold tracking-widest uppercase transition-colors cursor-pointer whitespace-nowrap ${isActive('/sobre') ? 'text-segredo-yellow' : 'text-white hover:text-segredo-yellow'
                  }`}
              >
                Sobre nós
              </Link>
              <Link
                to="/contato"
                className={`text-xs font-bold tracking-widest uppercase transition-colors cursor-pointer whitespace-nowrap ${isActive('/contato') ? 'text-segredo-yellow' : 'text-white hover:text-segredo-yellow'
                  }`}
              >
                Contactos
              </Link>
            </nav>

            <div className="hidden lg:flex items-center gap-4">
              <a
                href="https://wa.me/351966054800?text=Olá,%20preciso%20de%20um%20serviço%20de%20chaveiro"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2 bg-segredo-yellow text-segredo-black rounded-full font-bold uppercase text-xs tracking-wide hover:bg-segredo-yellow-hover transition-all cursor-pointer whitespace-nowrap shadow-md hover:shadow-lg hover:-translate-y-0.5 flex items-center gap-2 animate-pulse-ring"
              >
                <i className="ri-phone-line text-lg"></i>
                966 054 800
              </a>
            </div>

            <button
              onClick={() => setIsMenuOpen(true)}
              className="lg:hidden w-10 h-10 flex items-center justify-center text-gray-400 hover:text-white transition-colors cursor-pointer"
              aria-label="Abrir menu"
            >
              <i className="ri-menu-line text-2xl"></i>
            </button>
          </div>
        </div>
      </header>
      {
        isMenuOpen && (
          <div className="lg:hidden fixed inset-0 z-40 bg-[#0F0F0F] flex flex-col pt-20 px-6 overflow-y-auto animate-fade-in-down">
            {/* Close Button inside menu for better UX */}
            <button
              onClick={() => setIsMenuOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white p-2"
            >
              <i className="ri-close-line text-3xl"></i>
            </button>

            <nav className="flex flex-col gap-6 text-center">
              <Link
                to="/"
                className="text-2xl font-bold text-white hover:text-segredo-yellow transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                HOME
              </Link>

              {/* Mobile Services Accordion */}
              <div className="flex flex-col items-center">
                <button
                  onClick={() => setIsServicesOpen(!isServicesOpen)}
                  className="text-2xl font-bold text-white hover:text-segredo-yellow transition-colors flex items-center gap-2"
                >
                  SERVIÇOS
                  <i className={`ri-arrow-down-s-line transition-transform duration-300 ${isServicesOpen ? 'rotate-180' : ''}`}></i>
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 flex flex-col gap-4 mt-4 w-full ${isServicesOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}
                >
                  {serviceLinks.map((service) => (
                    <Link
                      key={service.path}
                      to={service.path}
                      className="text-gray-400 hover:text-segredo-yellow text-lg uppercase tracking-widest"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {service.label}
                    </Link>
                  ))}
                </div>
              </div>

              <Link
                to="/blog"
                className="text-2xl font-bold text-white hover:text-segredo-yellow transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                BLOG
              </Link>

              <Link
                to="/sobre"
                className="text-2xl font-bold text-white hover:text-segredo-yellow transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                SOBRE NÓS
              </Link>

              <Link
                to="/contato"
                className="text-2xl font-bold text-white hover:text-segredo-yellow transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                CONTACTOS
              </Link>

              <div className="mt-8">
                <a
                  href="https://wa.me/351966054800?text=Olá,%20preciso%20de%20ajuda"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block px-8 py-4 bg-segredo-yellow text-segredo-black rounded-full font-bold uppercase tracking-widest text-sm shadow-[0_0_20px_rgba(253,200,0,0.3)] hover:shadow-[0_0_30px_rgba(253,200,0,0.5)] transition-all"
                >
                  <i className="ri-whatsapp-line mr-2"></i>
                  WhatsApp 24H
                </a>
              </div>
            </nav>
          </div>
        )
      }
    </>
  );
}
