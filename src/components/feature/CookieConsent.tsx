import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function CookieConsent() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        // Check if user has already consented
        const consent = localStorage.getItem('cookieConsent');
        if (!consent) {
            // Show banner after a small delay for better UX
            const timer = setTimeout(() => {
                setIsVisible(true);
            }, 1000);
            return () => clearTimeout(timer);
        }
    }, []);

    const handleAccept = () => {
        localStorage.setItem('cookieConsent', 'true');
        setIsVisible(false);
    };

    if (!isVisible) return null;

    return (
        <div className="fixed bottom-4 right-4 z-50 max-w-sm w-[calc(100%-2rem)] bg-white border-l-4 border-segredo-yellow shadow-2xl rounded-sm p-4 animate-fade-in-up">
            <div className="flex flex-col gap-3">
                <div className="text-xs text-gray-600 leading-relaxed">
                    <p>
                        Utilizamos cookies para melhorar a sua experiência. Ao continuar a navegar, aceita a nossa{' '}
                        <Link to="/politica-cookies" className="text-segredo-black underline hover:text-segredo-yellow transition-colors">
                            Política de Cookies
                        </Link>
                        .
                    </p>
                </div>
                <div className="flex justify-end">
                    <button
                        onClick={handleAccept}
                        className="px-4 py-1.5 bg-segredo-black text-white text-xs font-bold uppercase tracking-widest hover:bg-segredo-yellow hover:text-segredo-black transition-all rounded-sm"
                    >
                        Aceitar
                    </button>
                </div>
            </div>
        </div>
    );
}
