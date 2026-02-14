import { useEffect } from 'react';

export default function PrivacyPolicyPage() {
    useEffect(() => {
        document.title = 'Política de Privacidade | Chaveiro Serralheiro';
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="min-h-screen bg-white font-sans text-gray-900 pt-24 pb-20">
            <div className="container mx-auto px-6 lg:px-12 max-w-4xl">
                <h1 className="text-4xl font-bold text-segredo-black mb-8">Política de Privacidade</h1>
                <div className="prose prose-lg text-gray-600">
                    <p>A sua privacidade é importante para nós. É política do Chaveiro Serralheiro respeitar a sua privacidade em relação a qualquer informação sua que possamos recolher no site Chaveiro Serralheiro, e outros sites que possuímos e operamos.</p>

                    <h3>Recolha de Informação</h3>
                    <p>Solicitamos informações pessoais apenas quando realmente precisamos delas para lhe fornecer um serviço. Fazemo-lo por meios justos e legais, com o seu conhecimento e consentimento. Também informamos por que estamos a recolher e como será usado.</p>

                    <h3>Retenção de Dados</h3>
                    <p>Apenas retemos as informações recolhidas pelo tempo necessário para fornecer o serviço solicitado. Quando armazenamos dados, protegemo-los dentro de meios comercialmente aceitáveis ​​para evitar perdas e roubos, bem como acesso, divulgação, cópia, uso ou modificação não autorizados.</p>

                    <h3>Partilha de Dados</h3>
                    <p>Não compartilhamos informações de identificação pessoal publicamente ou com terceiros, exceto quando exigido por lei.</p>

                    <h3>Links para Sites de Terceiros</h3>
                    <p>O nosso site pode ter links para sites externos que não são operados por nós. Esteja ciente de que não temos controlo sobre o conteúdo e práticas desses sites e não podemos aceitar responsabilidade pelas suas respectivas políticas de privacidade.</p>

                    <h3>Compromisso do Usuário</h3>
                    <p>O utilizador compromete-se a fazer uso adequado dos conteúdos e da informação que o Chaveiro Serralheiro oferece no site e com caráter enunciativo, mas não limitativo:</p>
                    <ul>
                        <li>A) Não se envolver em atividades que sejam ilegais ou contrárias à boa fé a à ordem pública;</li>
                        <li>B) Não difundir propaganda ou conteúdo de natureza racista, xenofóbica, ou azar, qualquer tipo de pornografia ilegal, de apologia ao terrorismo ou contra os direitos humanos;</li>
                        <li>C) Não causar danos aos sistemas físicos (hardware) e lógicos (software) do Chaveiro Serralheiro, de seus fornecedores ou terceiros, para introduzir ou disseminar vírus informáticos.</li>
                    </ul>

                    <h3>Mais Informações</h3>
                    <p>Esperemos que esteja esclarecido e, como mencionado anteriormente, se houver algo que você não tem certeza se precisa ou não, geralmente é mais seguro deixar os cookies ativados, caso interaja com um dos recursos que você usa no nosso site.</p>

                    <p>Esta política é efetiva a partir de <strong>Fevereiro</strong> de <strong>2026</strong>.</p>
                </div>
            </div>
        </div>
    );
}
