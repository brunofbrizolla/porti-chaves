import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { blogPosts } from '../../data/blogPosts';

export default function BlogPage() {
    useEffect(() => {
        document.title = 'Blog | Segredo das Chaves - Dicas de Segurança';
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="bg-white min-h-screen pt-20 font-sans text-gray-900">
            {/* Hero Section - VoltsFlow Minimalist */}
            <section className="bg-gray-50 py-24 text-center">
                <div className="container mx-auto px-6 lg:px-12">
                    <span className="text-segredo-yellow font-bold uppercase tracking-widest text-xs mb-4 block">
                        Nosso Jornal
                    </span>
                    <h1 className="text-5xl md:text-6xl font-bold mb-6 text-segredo-black">
                        Notícias & Dicas
                    </h1>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
                        Fique por dentro das últimas novidades sobre segurança, fechaduras e proteção residencial.
                    </p>
                </div>
            </section>

            {/* Blog Grid - VoltsFlow Style */}
            <section className="py-24">
                <div className="container mx-auto px-6 lg:px-12">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
                        {blogPosts.map((post) => (
                            <div key={post.id} className="group flex flex-col h-full">
                                <Link to={`/blog/${post.slug}`} className="block overflow-hidden rounded-2xl mb-6 relative">
                                    <img
                                        src={post.image}
                                        alt={post.title}
                                        className="w-full h-64 object-cover transform group-hover:scale-105 transition-transform duration-700"
                                    />
                                    <div className="absolute top-4 left-4">
                                        <span className="bg-white/95 backdrop-blur-sm text-segredo-black px-4 py-1 text-[10px] font-bold uppercase tracking-widest rounded-sm shadow-sm">
                                            {post.category}
                                        </span>
                                    </div>
                                </Link>

                                <div className="flex-grow flex flex-col">
                                    <div className="flex items-center gap-4 text-xs text-gray-400 font-bold uppercase tracking-widest mb-3">
                                        <span>{post.date}</span>
                                        <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                                        <span>{post.readTime}</span>
                                    </div>

                                    <h2 className="text-2xl font-bold text-segredo-black mb-3 leading-tight group-hover:text-segredo-yellow transition-colors">
                                        <Link to={`/blog/${post.slug}`}>
                                            {post.title}
                                        </Link>
                                    </h2>

                                    <p className="text-gray-600 leading-relaxed mb-6 line-clamp-3">
                                        {post.excerpt}
                                    </p>

                                    <Link
                                        to={`/blog/${post.slug}`}
                                        className="mt-auto inline-flex items-center text-segredo-black font-bold text-xs uppercase tracking-widest hover:text-segredo-yellow transition-colors gap-2"
                                    >
                                        Ler Artigo <i className="ri-arrow-right-line"></i>
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Newsletter / CTA - VoltsFlow Style */}
                    <div className="mt-32 bg-segredo-black rounded-3xl p-12 lg:p-20 text-center relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-96 h-96 bg-segredo-yellow/20 rounded-full blur-[100px] -mr-20 -mt-20 pointer-events-none"></div>
                        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px] -ml-20 -mb-20 pointer-events-none"></div>

                        <div className="relative z-10 max-w-3xl mx-auto">
                            <span className="text-segredo-yellow font-bold uppercase tracking-widest text-xs mb-4 block">
                                Fale Connosco
                            </span>
                            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
                                Tem um projeto de segurança em mente?
                            </h2>
                            <p className="text-gray-400 mb-10 text-lg leading-relaxed">
                                Ajudamos a proteger o que é mais importante para si. Contacte-nos para uma avaliação gratuita.
                            </p>
                            <Link
                                to="/contato"
                                className="inline-flex items-center justify-center gap-3 px-10 py-5 bg-segredo-yellow text-segredo-black rounded-sm font-bold uppercase tracking-widest text-sm hover:bg-white transition-all shadow-lg hover:-translate-y-1"
                            >
                                Solicitar Orçamento
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

