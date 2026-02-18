import { useEffect, useState } from 'react';

export default function MobileStickyBar() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            // Show after scrolling 100px
            if (window.scrollY > 100) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div
            className={`fixed bottom-0 left-0 right-0 z-50 bg-white shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] p-3 md:hidden transition-transform duration-300 ${isVisible ? 'translate-y-0' : 'translate-y-full'
                }`}
        >
            <div className="flex gap-3">
                <a
                    href="https://wa.me/351966054800"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-[#25D366] text-white py-3 rounded-xl font-bold text-center shadow-sm flex items-center justify-center gap-2 active:scale-95 transition-transform"
                >
                    <i className="ri-whatsapp-line text-xl"></i>
                    WhatsApp
                </a>
                <a
                    href="tel:+351966054800"
                    className="flex-1 bg-segredo-yellow text-segredo-black py-3 rounded-xl font-bold text-center shadow-sm flex items-center justify-center gap-2 active:scale-95 transition-transform"
                >
                    <i className="ri-phone-fill text-xl"></i>
                    Ligar 24h
                </a>
            </div>
            <div className="text-center text-[10px] text-gray-400 mt-1 font-medium">
                Chegamos em 30 minutos
            </div>
        </div>
    );
}
