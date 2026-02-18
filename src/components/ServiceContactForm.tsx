import { useState } from 'react';

export default function ServiceContactForm({ compact = false }: { compact?: boolean }) {
    // Native form submission via FormSubmit.co - no state needed for basic implementation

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
                                                <p className="font-bold">966 054 800</p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-segredo-yellow">
                                                <i className="ri-mail-fill"></i>
                                            </div>
                                            <div>
                                                <p className="text-xs text-gray-400 uppercase tracking-wider">Email</p>
                                                <p className="font-bold text-sm">portichavesptc@hotmail.com</p>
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
                            <div className={`${compact ? 'w-full' : 'lg:w-3/5'} p-10`}>
                                <form action="https://formsubmit.co/portichavesptc@hotmail.com" method="POST" className="space-y-6">
                                    <input type="hidden" name="_subject" value="Novo Pedido de Orçamento - Portichaves" />
                                    <input type="hidden" name="_captcha" value="false" />
                                    <input type="hidden" name="_next" value="https://portichaves.pt/obrigado" />
                                    <input type="hidden" name="_template" value="table" />

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label htmlFor="name" className="block text-sm font-bold text-gray-700 mb-2">Nome Completo</label>
                                            <input
                                                type="text"
                                                id="name"
                                                name="name"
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
                                                required
                                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-segredo-yellow/50 focus:border-segredo-yellow transition-all"
                                                placeholder="Ex: Portimão, Alvor..."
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
                                            required
                                            maxLength={300}
                                            rows={4}
                                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-segredo-yellow/50 focus:border-segredo-yellow transition-all resize-none"
                                            placeholder="Descreva o seu problema..."
                                        ></textarea>
                                    </div>

                                    <button
                                        type="submit"
                                        className="w-full py-4 bg-segredo-black text-white font-bold uppercase tracking-widest hover:bg-segredo-yellow hover:text-segredo-black transition-all rounded-lg shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center justify-center gap-2"
                                    >
                                        Enviar Pedido
                                        <i className="ri-arrow-right-line"></i>
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
        </section>
    );
}
