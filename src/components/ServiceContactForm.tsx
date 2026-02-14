import { useState } from 'react';

export default function ServiceContactForm({ compact = false }: { compact?: boolean }) {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        location: '',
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

        // Simulate sending for now or use EmailJS logic here
        // const serviceId = 'YOUR_SERVICE_ID';
        // const templateId = 'YOUR_TEMPLATE_ID';
        // const publicKey = 'YOUR_PUBLIC_KEY';

        try {
            // Simulation delay
            await new Promise(resolve => setTimeout(resolve, 1500));

            // In a real implementation:
            // await emailjs.send(serviceId, templateId, formData, publicKey);

            setStatus('success');
            setFormData({ name: '', email: '', phone: '', location: '', message: '' });
            setTimeout(() => setStatus('idle'), 5000);
        } catch (error) {
            setStatus('error');
            setTimeout(() => setStatus('idle'), 5000);
        }
    };

    return (
        <section className="py-24 bg-white" id="contact-form-section">
            <div className="container mx-auto px-6 lg:px-12">
                <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-premium border border-gray-100 overflow-hidden">
                    <div className={`flex flex-col ${compact ? '' : 'lg:flex-row'}`}>
                        {!compact && (
                            <div className="lg:w-2/5 bg-segredo-black text-white p-10 flex flex-col justify-between relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-64 h-64 bg-segredo-yellow opacity-10 rounded-full blur-3xl transform translate-x-1/3 -translate-y-1/3"></div>
                                <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500 opacity-10 rounded-full blur-3xl transform -translate-x-1/3 translate-y-1/3"></div>

                                <div className="relative z-10">
                                    <span className="text-segredo-yellow font-bold uppercase tracking-widest text-xs mb-4 block">Fale Connosco</span>
                                    <h2 className="text-3xl font-bold mb-6">Solicite um Orçamento</h2>
                                    <p className="text-gray-400 mb-8 leading-relaxed">
                                        Preencha o formulário e entraremos em contacto o mais breve possível com a melhor solução para si.
                                    </p>

                                    <div className="space-y-6">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-segredo-yellow">
                                                <i className="ri-phone-fill"></i>
                                            </div>
                                            <div>
                                                <p className="text-xs text-gray-400 uppercase tracking-wider">Telefone</p>
                                                <p className="font-bold">965 715 768</p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-segredo-yellow">
                                                <i className="ri-mail-fill"></i>
                                            </div>
                                            <div>
                                                <p className="text-xs text-gray-400 uppercase tracking-wider">Email</p>
                                                <p className="font-bold text-sm">geral@chaveiroserralheiro.pt</p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-segredo-yellow">
                                                <i className="ri-time-fill"></i>
                                            </div>
                                            <div>
                                                <p className="text-xs text-gray-400 uppercase tracking-wider">Atendimento</p>
                                                <p className="font-bold">24 Horas / 7 Dias</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        <div className={`${compact ? 'w-full' : 'lg:w-3/5'} p-10`}>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label htmlFor="name" className="block text-sm font-bold text-gray-700 mb-2">Nome Completo</label>
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-segredo-yellow/50 focus:border-segredo-yellow transition-all"
                                            placeholder="Seu nome"
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="phone" className="block text-sm font-bold text-gray-700 mb-2">Telemóvel</label>
                                        <input
                                            type="tel"
                                            id="phone"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-segredo-yellow/50 focus:border-segredo-yellow transition-all"
                                            placeholder="Seu contacto"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label htmlFor="email" className="block text-sm font-bold text-gray-700 mb-2">Email</label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-segredo-yellow/50 focus:border-segredo-yellow transition-all"
                                            placeholder="seu@email.com"
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="location" className="block text-sm font-bold text-gray-700 mb-2">Localidade</label>
                                        <input
                                            type="text"
                                            id="location"
                                            name="location"
                                            value={formData.location}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-segredo-yellow/50 focus:border-segredo-yellow transition-all"
                                            placeholder="Ex: Lisboa, Benfica..."
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="message" className="block text-sm font-bold text-gray-700 mb-2">
                                        Mensagem <span className="text-gray-400 font-normal text-xs">(Max. 300 caracteres)</span>
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        maxLength={300}
                                        rows={4}
                                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-segredo-yellow/50 focus:border-segredo-yellow transition-all resize-none"
                                        placeholder="Descreva o seu problema..."
                                    ></textarea>
                                    <div className="text-right text-xs text-gray-400 mt-1">
                                        {formData.message.length}/300
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    disabled={status === 'sending'}
                                    className="w-full py-4 bg-segredo-black text-white font-bold uppercase tracking-widest hover:bg-segredo-yellow hover:text-segredo-black transition-all rounded-lg shadow-lg hover:shadow-xl hover:-translate-y-1 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                >
                                    {status === 'sending' ? (
                                        <>
                                            <i className="ri-loader-4-line animate-spin text-xl"></i>
                                            Enviando...
                                        </>
                                    ) : (
                                        <>
                                            Enviar Pedido
                                            <i className="ri-arrow-right-line"></i>
                                        </>
                                    )}
                                </button>

                                {status === 'success' && (
                                    <div className="p-4 bg-green-50 border border-green-200 text-green-700 rounded-lg text-sm text-center animate-fade-in">
                                        <i className="ri-checkbox-circle-line text-lg align-middle mr-2"></i>
                                        Mensagem enviada com sucesso! Entraremos em contacto brevemente.
                                    </div>
                                )}

                                {status === 'error' && (
                                    <div className="p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm text-center animate-fade-in">
                                        <i className="ri-error-warning-line text-lg align-middle mr-2"></i>
                                        Ocorreu um erro ao enviar. Por favor, tente novamente ou ligue-nos.
                                    </div>
                                )}
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
