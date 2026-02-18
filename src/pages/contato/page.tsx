import { useState, useEffect } from 'react';

export default function ContatoPage() {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    telefone: '',
    mensagem: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  useEffect(() => {
    document.title = 'Contactos | PORTICHAVES - 24h em Portimão';
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulation
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({ nome: '', email: '', telefone: '', mensagem: '' });
    }, 1500);
  };

  const contactInfo = [
    {
      icon: 'ri-phone-line',
      title: 'Ligue Agora',
      value: '966 054 800',
      link: 'tel:+351966054800',
    },
    {
      icon: 'ri-whatsapp-line',
      title: 'WhatsApp 24h',
      value: '966 054 800',
      link: 'https://wa.me/351966054800',
    },
    {
      icon: 'ri-mail-line',
      title: 'Email',
      value: 'portichavesptc@hotmail.com',
      link: 'mailto:portichavesptc@hotmail.com',
    }
  ];

  return (
    <div className="bg-white min-h-screen pt-20 font-sans text-gray-900">
      {/* Hero Section */}
      <section className="pt-24 pb-16 lg:pb-32 bg-gray-50 px-6 text-center">
        <div className="container mx-auto max-w-4xl">
          <span className="text-segredo-yellow font-bold uppercase tracking-widest text-xs mb-4 block">
            Fale Connosco
          </span>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-segredo-black leading-tight mb-8">
            Estamos Aqui Para Ajudar
          </h1>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed">
            Precisa de um orçamento ou tem uma emergência? Entre em contacto connosco a qualquer hora.
          </p>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="pb-32 px-6">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div className="bg-white p-10 rounded-3xl shadow-2xl border border-gray-100">
              <h2 className="text-3xl font-bold text-segredo-black mb-8">Envie uma Mensagem</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="nome" className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Nome</label>
                  <input
                    type="text"
                    id="nome"
                    name="nome"
                    value={formData.nome}
                    onChange={handleInputChange}
                    className="w-full px-6 py-4 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-segredo-yellow outline-none transition-all"
                    placeholder="Nome completo"
                    required
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="email" className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Email</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-6 py-4 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-segredo-yellow outline-none transition-all"
                      placeholder="seu@email.com"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="telefone" className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Telefone</label>
                    <input
                      type="tel"
                      id="telefone"
                      name="telefone"
                      value={formData.telefone}
                      onChange={handleInputChange}
                      className="w-full px-6 py-4 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-segredo-yellow outline-none transition-all"
                      placeholder="+351 912 345 678"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="mensagem" className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Mensagem</label>
                  <textarea
                    id="mensagem"
                    name="mensagem"
                    value={formData.mensagem}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full px-6 py-4 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-segredo-yellow outline-none transition-all resize-none"
                    placeholder="Como podemos ajudar?"
                    required
                  ></textarea>
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-5 bg-segredo-yellow text-segredo-black font-bold uppercase tracking-widest text-sm rounded-xl hover:bg-black hover:text-white transition-all shadow-lg"
                >
                  {isSubmitting ? 'A enviar...' : 'Enviar Mensagem'}
                </button>
                {submitStatus === 'success' && (
                  <div className="p-4 bg-green-50 text-green-700 rounded-xl text-center font-bold">
                    Mensagem enviada com sucesso!
                  </div>
                )}
              </form>
            </div>

            {/* Contact Info & Map */}
            <div className="space-y-12">
              <div className="grid grid-cols-1 gap-6">
                {contactInfo.map((info, idx) => (
                  <a key={idx} href={info.link} className="flex items-center gap-6 p-8 bg-gray-50 rounded-2xl hover:bg-white hover:shadow-xl transition-all border border-transparent hover:border-gray-100 group">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-segredo-black text-2xl shadow-sm group-hover:bg-segredo-yellow group-hover:text-white transition-colors">
                      <i className={info.icon}></i>
                    </div>
                    <div>
                      <h3 className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-1">{info.title}</h3>
                      <p className="text-2xl font-bold text-segredo-black">{info.value}</p>
                    </div>
                  </a>
                ))}
              </div>

              <div className="bg-gray-200 rounded-3xl overflow-hidden h-80 relative">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3181.714426298539!2d-8.5385637!3d37.1368944!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd1b30501170757d%3A0x286f05bda3937397!2sR.%20Coronel%20Armando%20da%20Silva%20Ma%C3%A7anita%206%2C%208500-383%20Portim%C3%A3o!5e0!3m2!1spt-PT!2spt!4v1643723400000!5m2!1spt-PT!2spt"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  title="Localização"
                  className="grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

