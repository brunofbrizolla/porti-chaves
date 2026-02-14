import { useEffect } from 'react';

export default function CookiePolicyPage() {
    useEffect(() => {
        document.title = 'Política de Cookies | Chaveiro Serralheiro';
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="min-h-screen bg-white font-sans text-gray-900 pt-24 pb-20">
            <div className="container mx-auto px-6 lg:px-12 max-w-4xl">
                <h1 className="text-4xl font-bold text-segredo-black mb-8">Política de Cookies</h1>
                <div className="prose prose-lg text-gray-600">
                    <h3>O que são cookies?</h3>
                    <p>Como é prática comum em quase todos os sites profissionais, este site usa cookies, que são pequenos arquivos descarregados no seu computador, para melhorar a sua experiência. Esta página descreve quais informações eles recolhem, como as usamos e por que às vezes precisamos armazenar esses cookies.</p>

                    <h3>Como usamos os cookies?</h3>
                    <p>Utilizamos cookies por vários motivos, detalhados abaixo. Infelizmente, na maioria dos casos, não existem opções padrão do setor para desativar os cookies sem desativar completamente a funcionalidade e os recursos que eles adicionam a este site. É recomendável que você deixe todos os cookies se não tiver certeza se precisa ou não deles, caso sejam usados ​​para fornecer um serviço que você usa.</p>

                    <h3>Desativar cookies</h3>
                    <p>Você pode impedir a configuração de cookies ajustando as configurações do seu navegador (consulte a Ajuda do navegador para saber como fazer isso). Esteja ciente de que a desativação de cookies afetará a funcionalidade deste e de muitos outros sites que você visita.</p>

                    <h3>Cookies que definimos</h3>
                    <ul>
                        <li>
                            <strong>Cookies relacionados a formulários</strong><br />
                            Quando você envia dados por meio de um formulário como os encontrados nas páginas de contacto ou nos formulários de comentários, os cookies podem ser configurados para lembrar os detalhes do utilizador para correspondência futura.
                        </li>
                        <li>
                            <strong>Cookies de preferências do site</strong><br />
                            Para proporcionar uma ótima experiência neste site, fornecemos a funcionalidade para definir as suas preferências de como esse site é executado quando você o usa. Para lembrar as suas preferências, precisamos definir cookies para que essas informações possam ser chamadas sempre que você interagir com uma página for afetada pelas suas preferências.
                        </li>
                    </ul>

                    <h3>Cookies de Terceiros</h3>
                    <p>Em alguns casos especiais, também usamos cookies fornecidos por terceiros confiáveis. A seção a seguir detalha quais cookies de terceiros você pode encontrar através deste site.</p>
                    <ul>
                        <li>Este site usa o Google Analytics, que é uma das soluções de análise mais difundidas e confiáveis ​​da Web, para nos ajudar a entender como você usa o site e como podemos melhorar a sua experiência. Esses cookies podem rastrear itens como quanto tempo você gasta no site e as páginas visitadas, para que possamos continuar produzindo conteúdo atraente.</li>
                    </ul>

                    <h3>Mais informações</h3>
                    <p>Esperemos que esteja esclarecido e, como mencionado anteriormente, se houver algo que você não tem certeza se precisa ou não, geralmente é mais seguro deixar os cookies ativados, caso interaja com um dos recursos que você usa no nosso site.</p>
                </div>
            </div>
        </div>
    );
}
