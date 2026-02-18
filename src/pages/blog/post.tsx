import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { blogPosts, type BlogPost } from '../../data/blogPosts';
import BlogContactForm from '../../components/BlogContactForm';

export default function BlogPostPage() {
    const { slug } = useParams<{ slug: string }>();
    const [post, setPost] = useState<BlogPost | null>(null);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [slug]);

    useEffect(() => {
        if (slug) {
            const foundPost = blogPosts.find((p) => p.slug === slug);
            if (foundPost) {
                setPost(foundPost);
                document.title = `${foundPost.title} | Segredo das Chaves Blog`;

                // Simple meta description update (for SEO purposes)
                const metaDesc = document.querySelector('meta[name="description"]');
                if (metaDesc) {
                    metaDesc.setAttribute('content', foundPost.metaDescription);
                } else {
                    const newMeta = document.createElement('meta');
                    newMeta.name = 'description';
                    newMeta.content = foundPost.metaDescription;
                    document.head.appendChild(newMeta);
                }
            }
        }
    }, [slug]);

    if (!post) {
        return (
            <div className="flex items-center justify-center min-h-screen text-gray-500 font-serif text-xl">
                A carregar artigo...
            </div>
        );
    }

    // Find related posts (exclude current)
    const relatedPosts = blogPosts.filter(p => p.id !== post.id).slice(0, 3);

    return (
        <div className="bg-white min-h-screen pt-20 font-sans text-gray-900">
            {/* Feature Layout */}
            {post.layout === 'featured' && (
                <>
                    <div className="relative h-[80vh] min-h-[600px] w-full overflow-hidden">
                        <img
                            src={post.image}
                            alt={post.title}
                            className="absolute inset-0 w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/60"></div>
                        <div className="absolute inset-0 flex items-center justify-center text-center px-6">
                            <div className="max-w-4xl">
                                <span className="inline-block bg-[#FDC800] text-black font-bold uppercase tracking-widest text-xs px-3 py-1 mb-6 rounded-sm">
                                    {post.category}
                                </span>
                                <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight drop-shadow-lg">
                                    {post.title}
                                </h1>
                                <div className="flex items-center justify-center gap-4 text-gray-300 text-sm font-medium uppercase tracking-widest">
                                    <span>{post.date}</span>
                                    <span className="w-1 h-1 bg-gray-500 rounded-full"></span>
                                    <span>{post.readTime}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            )}

            {/* Standard Layout */}
            {(post.layout === 'standard' || !post.layout) && (
                <>
                    <header className="pt-32 pb-12 lg:pb-20 bg-gray-50 text-center px-6">
                        <div className="container mx-auto max-w-4xl">
                            <div className="flex items-center justify-center gap-4 text-xs font-bold uppercase tracking-widest text-gray-500 mb-6">
                                <span className="text-segredo-yellow">{post.category}</span>
                                <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                                <span>{post.date}</span>
                                <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                                <span>{post.readTime}</span>
                            </div>

                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-segredo-black leading-tight mb-8">
                                {post.title}
                            </h1>

                            <div className="flex items-center justify-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-segredo-yellow/10 flex items-center justify-center text-segredo-yellow font-bold text-lg">
                                    {post.author.charAt(0)}
                                </div>
                                <div className="text-left">
                                    <p className="text-xs font-bold uppercase tracking-widest text-segredo-black">Por {post.author}</p>
                                    <p className="text-xs text-gray-500">Especialista de Segurança</p>
                                </div>
                            </div>
                        </div>
                    </header>

                    <div className="container mx-auto px-6 lg:px-12 -mt-8 mb-16 relative z-10">
                        <img
                            src={post.image}
                            alt={post.title}
                            className="w-full h-[400px] lg:h-[600px] object-cover rounded-3xl shadow-2xl"
                        />
                    </div>
                </>
            )}

            {/* Minimal Layout */}
            {post.layout === 'minimal' && (
                <header className="pt-32 pb-12 container mx-auto px-6 lg:px-12 max-w-3xl">
                    <span className="text-gray-400 font-bold uppercase tracking-widest text-xs mb-4 block">
                        {post.category} — {post.date}
                    </span>
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8 leading-tight">
                        {post.title}
                    </h1>
                    <div className="h-1 w-20 bg-[#FDC800] mb-12"></div>
                </header>
            )}

            {/* Article Content & Sidebar */}
            <div className="container mx-auto px-6 lg:px-12 pb-24">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    {/* Main Content */}
                    <article className="lg:col-span-8 lg:col-start-2">
                        <div
                            className="max-w-none text-gray-700 font-sans text-lg leading-relaxed
                            [&_h2]:text-3xl [&_h2]:font-bold [&_h2]:text-segredo-black [&_h2]:mt-12 [&_h2]:mb-6 [&_h2]:leading-tight [&_h2]:pl-4 [&_h2]:border-l-4 [&_h2]:border-segredo-yellow
                            [&_h3]:text-2xl [&_h3]:font-bold [&_h3]:text-segredo-black [&_h3]:mt-8 [&_h3]:mb-4
                            [&_p]:text-lg [&_p]:text-gray-700 [&_p]:leading-relaxed [&_p]:mb-6
                            [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-8 [&_ul]:space-y-3
                            [&_li]:text-lg [&_li]:text-gray-700 [&_li]:leading-relaxed [&_li::marker]:text-segredo-yellow [&_li::marker]:font-bold
                            [&_strong]:font-bold [&_strong]:text-segredo-black
                            [&_blockquote]:border-l-4 [&_blockquote]:border-segredo-black [&_blockquote]:bg-segredo-yellow/10 [&_blockquote]:py-6 [&_blockquote]:px-8 [&_blockquote]:not-italic [&_blockquote]:font-medium [&_blockquote]:text-segredo-black [&_blockquote]:rounded-r-lg [&_blockquote]:my-10"
                            dangerouslySetInnerHTML={{ __html: post.content }}
                        />

                        {/* Tags */}
                        <div className="mt-16 pt-8 border-t border-gray-100">
                            <h3 className="text-sm font-bold uppercase tracking-widest text-segredo-black mb-4">Tags do Artigo:</h3>
                            <div className="flex flex-wrap gap-2">
                                {post.tags.map(tag => (
                                    <span key={tag} className="bg-gray-100 text-gray-500 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wide hover:bg-segredo-yellow hover:text-white transition-colors cursor-default">
                                        #{tag}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* CTA Post-Article */}
                        <div className="mt-16">
                            <BlogContactForm />
                        </div>
                    </article>
                </div>

                {/* Related Posts */}
                {relatedPosts.length > 0 && (
                    <div className="mt-24 pt-16 border-t border-gray-200">
                        <div className="flex items-center justify-between mb-12">
                            <h2 className="text-3xl font-bold text-segredo-black">Artigos Relacionados</h2>
                            <Link to="/blog" className="hidden md:inline-flex text-segredo-black font-bold uppercase tracking-widest text-xs border-b-2 border-segredo-yellow pb-1 hover:text-segredo-yellow transition-colors">
                                Ver Todo o Blog
                            </Link>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {relatedPosts.map(related => (
                                <Link key={related.id} to={`/blog/${related.slug}`} className="group block">
                                    <div className="relative h-48 overflow-hidden rounded-xl mb-4">
                                        <img
                                            src={related.image}
                                            alt={related.title}
                                            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                                        />
                                        <div className="absolute top-3 left-3">
                                            <span className="bg-white/90 backdrop-blur-sm text-segredo-black px-2 py-1 text-[10px] font-bold uppercase tracking-widest rounded-sm">
                                                {related.category}
                                            </span>
                                        </div>
                                    </div>
                                    <h3 className="text-xl font-bold text-segredo-black leading-tight group-hover:text-segredo-yellow transition-colors mb-2">
                                        {related.title}
                                    </h3>
                                    <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">
                                        Ler Artigo <i className="ri-arrow-right-line ml-1"></i>
                                    </p>
                                </Link>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

