import { useState } from 'react';

export default function BlogContactForm() {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
        message: ''
    });
    const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('sending');
        // Simulate sending
        setTimeout(() => {
            setStatus('success');
            setFormData({ name: '', phone: '', email: '', message: '' });
            setTimeout(() => setStatus('idle'), 5000);
        }, 1500);
    };

    return (
        <section className="mt-16 bg-[#111111] rounded-3xl overflow-hidden shadow-2xl relative">
            {/* Background Effects */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#FDC800]/10 rounded-full blur-[100px] -mr-20 -mt-20 pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px] -ml-20 -mb-20 pointer-events-none"></div>

            <div className="grid grid-cols-1 lg:grid-cols-2 relative z-10">
                {/* Left Side: Call to Action */}
                <div className="p-10 lg:p-16 flex flex-col justify-center">
                    <span className="text-[#FDC800] font-bold uppercase tracking-widest text-xs mb-4 flex items-center gap-2">
                        <span className="w-8 h-[2px] bg-[#FDC800]"></span>
                        Fale com um Especialista
                    </span>
                    <h3 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
                        Tem dúvidas sobre segurança?
                    </h3>
                    <p className="text-gray-400 mb-8 text-lg leading-relaxed">
                        Os nossos técnicos estão disponíveis para analisar o seu caso e propor a melhor solução de segurança para a sua casa ou empresa.
                    </p>

                    <div className="space-y-4">
                        <div className="flex items-center gap-4 text-white">
                            <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#FDC800] text-xl">
                                <i className="ri-shield-check-line"></i>
                            </div>
                            <div>
                                <h4 className="font-bold text-sm uppercase tracking-wider">Avaliação Gratuita</h4>
                                <p className="text-gray-400 text-sm">Sem compromisso</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4 text-white">
                            <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#FDC800] text-xl">
                                <i className="ri-time-line"></i>
                            </div>
                            <div>
                                <h4 className="font-bold text-sm uppercase tracking-wider">Resposta Rápida</h4>
                                <p className="text-gray-400 text-sm">Atendimento 24/7</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Side: Form */}
                <div className="bg-white/5 backdrop-blur-sm border-l border-white/10 p-10 lg:p-16">
                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div>
                                <label htmlFor="blog-name" className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Nome</label>
                                <input
                                    type="text"
                                    id="blog-name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#FDC800] focus:ring-1 focus:ring-[#FDC800] transition-colors"
                                    placeholder="Seu nome"
                                />
                            </div>
                            <div>
                                <label htmlFor="blog-phone" className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Telefone</label>
                                <input
                                    type="tel"
                                    id="blog-phone"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    required
                                    className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#FDC800] focus:ring-1 focus:ring-[#FDC800] transition-colors"
                                    placeholder="Contacto"
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="blog-email" className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Email</label>
                            <input
                                type="email"
                                id="blog-email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#FDC800] focus:ring-1 focus:ring-[#FDC800] transition-colors"
                                placeholder="seu@email.com"
                            />
                        </div>

                        <div>
                            <label htmlFor="blog-message" className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Como podemos ajudar?</label>
                            <textarea
                                id="blog-message"
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                required
                                rows={3}
                                className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#FDC800] focus:ring-1 focus:ring-[#FDC800] transition-colors resize-none"
                                placeholder="Descreva brevemente a sua questão..."
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            disabled={status === 'sending'}
                            className="w-full bg-[#FDC800] text-black font-bold uppercase tracking-widest py-4 rounded-lg hover:bg-white transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-4"
                        >
                            {status === 'sending' ? (
                                <>
                                    <i className="ri-loader-4-line animate-spin text-xl"></i>
                                    Enviando...
                                </>
                            ) : (
                                <>
                                    Solicitar Contacto
                                    <i className="ri-arrow-right-line"></i>
                                </>
                            )}
                        </button>

                        {status === 'success' && (
                            <div className="p-4 bg-green-500/10 border border-green-500/20 text-green-400 rounded-lg text-sm text-center animate-fade-in mt-4">
                                <i className="ri-checkbox-circle-line text-lg align-middle mr-2"></i>
                                Recebemos o seu pedido! Entraremos em contacto brevemente.
                            </div>
                        )}
                    </form>
                </div>
            </div>
        </section>
    );
}
