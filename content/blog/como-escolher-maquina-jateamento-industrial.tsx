export const sections = [
  { id: "comece-pelas-caracteristicas-da-peca", label: "1. Comece pelas características da peça" },
  { id: "transforme-a-necessidade-de-producao-em-requisito-tecnico", label: "2. Transforme a necessidade de produção em requisito técnico" },
  { id: "defina-claramente-o-resultado-esperado-do-jateamento", label: "3. Defina claramente o resultado esperado do jateamento" },
  { id: "avalie-se-o-processo-pede-turbina-ou-ar-comprimido", label: "4. Avalie se o processo pede turbina ou ar comprimido" },
  { id: "o-abrasivo-tambem-faz-parte-da-especificacao-da-maquina", label: "5. O abrasivo também faz parte da especificação da máquina" },
  { id: "defina-o-nivel-de-automacao-a-partir-do-processo", label: "6. Defina o nível de automação a partir do processo" },
  { id: "considere-layout-movimentacao-e-infraestrutura", label: "7. Considere layout, movimentação e infraestrutura" },
  { id: "avalie-o-custo-total-do-processo-nao-apenas-o-investimento-inicial", label: "8. Avalie o custo total do processo, não apenas o investimento inicial" },
  { id: "quando-um-equipamento-de-jateamento-sob-medida-faz-sentido", label: "9. Quando um equipamento de jateamento sob medida faz sentido?" },
  { id: "checklist-quais-informacoes-reunir-antes-de-solicitar-uma-maquina-de-jateamento", label: "Checklist: quais informações reunir antes de solicitar uma máquina de jateamento?" },
  { id: "perguntas-frequentes-sobre-escolha-de-maquina-de-jateamento-industrial", label: "Perguntas frequentes sobre escolha de máquina de jateamento industrial" },
  { id: "a-maquina-ideal-comeca-pela-analise-da-aplicacao", label: "A máquina ideal começa pela análise da aplicação" },
];

export default function EscolherMaquinaDeJateamento() {
  return (
    <>
      <p>Uma máquina de jateamento pode ser robusta, produtiva e tecnicamente bem construída, e ainda assim ser inadequada para determinada aplicação.</p>

      <p>Isso acontece porque <strong>não existe uma máquina de jateamento industrial ideal para todos os tipos de peças e processos</strong>. Uma configuração adequada para componentes pequenos produzidos em grandes volumes pode não atender peças pesadas, geometrias complexas ou uma linha que exige tratamento contínuo.</p>

      <p>Por isso, a escolha não deveria começar pelo modelo da máquina, pelo número de turbinas ou pelo tamanho da cabine.</p>

      <p>Ela deve começar pela <strong>aplicação</strong>.</p>

      <p>Fabricantes especializados em equipamentos de jateamento apontam fatores como características e dimensões da peça, acabamento requerido, capacidade de produção, movimentação de materiais, requisitos da instalação e integração do processo entre os elementos que determinam a escolha do equipamento.</p>

      <div className="tec-article-highlight">
        <strong>Em resumo:</strong>
        <p>A máquina de jateamento industrial ideal é aquela configurada para combinar <strong>peça, volume de produção, resultado superficial, abrasivo, movimentação e nível de automação</strong> de forma coerente.</p>
      </div>

      <h2 id="comece-pelas-caracteristicas-da-peca">1. Comece pelas características da peça</h2>

      <p>Antes de discutir a máquina, é necessário entender exatamente o que será jateado.</p>

      <p>Algumas das primeiras informações a levantar são:</p>

      <ul className="tec-article-list">
        <li>Dimensões mínimas e máximas das peças.</li>
        <li>Peso unitário e peso por carga.</li>
        <li>Material.</li>
        <li>Geometria.</li>
        <li>Existência de cavidades, rebaixos ou áreas de difícil acesso.</li>
        <li>Possibilidade ou não de contato entre as peças.</li>
        <li>Necessidade de tratar todas as faces ou somente regiões específicas.</li>
        <li>Forma atual de movimentação dentro da fábrica.</li>
      </ul>

      <p>Esses dados influenciam diretamente a forma como a peça será posicionada, movimentada e exposta ao abrasivo.</p>

      <p>Uma peça que pode se movimentar livremente durante o processo permite uma solução diferente daquela que não pode sofrer choque com outros componentes. Da mesma forma, chapas e perfis longos normalmente exigem uma lógica de transporte diferente de peças fundidas irregulares ou grandes conjuntos soldados.</p>

      <p>Na prática, o próprio método utilizado para transportar ou movimentar as peças durante o jateamento pode determinar a família de máquina mais apropriada.</p>

      <h3>Algumas configurações como ponto de partida</h3>

      <div className="tec-table-wrapper" role="region" aria-label="Configurações de equipamentos por tipo de aplicação" tabIndex={0}>
        <table className="tec-article-table">
          <thead>
            <tr>
              <th scope="col">Característica da aplicação</th>
              <th scope="col">Configuração que pode ser avaliada</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Peças que podem tombar ou se movimentar umas sobre as outras sem danos</td>
              <td>Sistemas do tipo <strong>tumblast, esteira ou tambor</strong>, em lote ou contínuos.</td>
            </tr>
            <tr>
              <td>Peças irregulares, delicadas ou que não devem ter contato entre si</td>
              <td><strong>Gancheiras, monovias ou mesas</strong>, dependendo das dimensões e do processo.</td>
            </tr>
            <tr>
              <td>Chapas, perfis e componentes longos</td>
              <td>Máquinas com <strong>transportador de roletes</strong>, especialmente para processos contínuos.</td>
            </tr>
            <tr>
              <td>Componentes grandes ou pesados</td>
              <td>Sistemas com <strong>mesa, carro ou movimentação especialmente projetada</strong>.</td>
            </tr>
            <tr>
              <td>Geometrias complexas, regiões internas ou tratamento localizado</td>
              <td>Sistemas por <strong>ar comprimido</strong> podem oferecer maior direcionamento do jato.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>Essa tabela deve ser entendida como orientação inicial. A configuração definitiva depende da combinação de todos os requisitos da aplicação.</p>

      <h2 id="transforme-a-necessidade-de-producao-em-requisito-tecnico">2. Transforme a necessidade de produção em requisito técnico</h2>

      <p>Dizer apenas que a empresa precisa de &quot;uma máquina mais produtiva&quot; não é suficiente para especificar um equipamento.</p>

      <p>É necessário transformar a produção desejada em informações mensuráveis.</p>

      <p>Por exemplo:</p>

      <ul className="tec-article-list">
        <li>Quantas peças precisam ser processadas por hora?</li>
        <li>Qual o peso processado por hora ou por turno?</li>
        <li>A operação trabalha com lotes ou fluxo contínuo?</li>
        <li>Quantos turnos serão realizados?</li>
        <li>Existem diferentes famílias de peças?</li>
        <li>Quanto tempo pode ser utilizado para carga e descarga?</li>
        <li>O equipamento fará parte de uma linha automática?</li>
        <li>O jateamento poderá se tornar gargalo da produção?</li>
      </ul>

      <p>O volume também precisa ser analisado junto com o acabamento desejado. <strong>Capacidade nominal sem considerar o tempo necessário para alcançar o resultado superficial exigido pode levar a uma especificação inadequada.</strong></p>

      <p>Em aplicações de alto volume e fluxo repetitivo, soluções contínuas podem fazer mais sentido. Em operações com grande variedade de peças ou lotes menores, flexibilidade pode ser um critério mais importante.</p>

      <p>Por isso, o objetivo não deveria ser simplesmente selecionar &quot;a máquina de maior capacidade&quot;, mas encontrar a capacidade compatível com o fluxo produtivo real.</p>

      <h2 id="defina-claramente-o-resultado-esperado-do-jateamento">3. Defina claramente o resultado esperado do jateamento</h2>

      <p>Uma das perguntas mais importantes antes de escolher uma máquina de jateamento industrial é:</p>

      <div className="tec-article-highlight">
        <strong>Como a peça precisa sair do equipamento?</strong>
      </div>

      <p>O objetivo pode ser, por exemplo:</p>

      <ul className="tec-article-list">
        <li>Remoção de carepa.</li>
        <li>Remoção de oxidação.</li>
        <li>Limpeza de peças fundidas.</li>
        <li>Preparação antes de pintura ou revestimento.</li>
        <li>Remoção de contaminantes.</li>
        <li>Acabamento superficial.</li>
        <li>Rebarbação, quando aplicável.</li>
        <li>Processos específicos de shot peening.</li>
      </ul>

      <p>Quanto mais claro for o resultado necessário, melhor poderá ser definida a combinação entre tipo de jateamento, abrasivo, exposição da peça e configuração da máquina.</p>

      <p>Também é importante informar qual processo vem depois do jateamento.</p>

      <p>Se a peça seguirá para pintura ou outro revestimento, por exemplo, os requisitos de preparação da superfície devem fazer parte da especificação desde o início.</p>

      <p>Não basta, portanto, solicitar uma peça &quot;limpa&quot;. É necessário definir <strong>o que significa uma superfície aprovada para aquela operação</strong>.</p>

      <h2 id="avalie-se-o-processo-pede-turbina-ou-ar-comprimido">4. Avalie se o processo pede turbina ou ar comprimido</h2>

      <p>Outra decisão importante envolve a forma de aceleração do abrasivo.</p>

      <h3>Jateamento por turbina</h3>

      <p>No <strong>jateamento por turbina</strong>, o abrasivo é acelerado mecanicamente por uma roda ou turbina. Essa tecnologia é amplamente empregada em aplicações de produção, principalmente quando há áreas maiores a serem tratadas e necessidade de alta capacidade de processamento.</p>

      <h3>Jateamento por ar comprimido</h3>

      <p>No <strong>jateamento por ar comprimido</strong>, o abrasivo é acelerado pneumaticamente e projetado através de bicos. A solução oferece maior liberdade para direcionar o jato e pode ser interessante em geometrias complexas, áreas localizadas e aplicações que exigem maior precisão.</p>

      <p>Portanto:</p>

      <ul className="tec-article-list">
        <li><strong>Turbina:</strong> tende a ser considerada quando produtividade, repetitividade e tratamento de áreas maiores são prioridades.</li>
        <li><strong>Ar comprimido:</strong> ganha relevância quando direcionamento, acessibilidade da geometria ou determinados abrasivos e acabamentos exigem maior flexibilidade.</li>
      </ul>

      <p>Não existe, porém, uma regra única. Material, geometria, produção e acabamento precisam ser avaliados em conjunto.</p>

      <h2 id="o-abrasivo-tambem-faz-parte-da-especificacao-da-maquina">5. O abrasivo também faz parte da especificação da máquina</h2>

      <p>Outro erro comum é tratar o abrasivo como uma decisão posterior à compra do equipamento.</p>

      <p>Na realidade, <strong>máquina e abrasivo fazem parte do mesmo processo</strong>.</p>

      <p>Características como tipo, tamanho, formato e dureza do abrasivo interferem no efeito produzido sobre a superfície. Referências técnicas do setor destacam que os resultados do jateamento dependem da combinação entre máquina, parâmetros de processo e meio abrasivo utilizado.</p>

      <p>Entre as informações que devem ser definidas estão:</p>

      <ul className="tec-article-list">
        <li>Tipo de abrasivo.</li>
        <li>Granulometria.</li>
        <li>Formato.</li>
        <li>Dureza.</li>
        <li>Resultado superficial esperado.</li>
        <li>Possibilidade de recuperação e reutilização.</li>
        <li>Compatibilidade com o processo e com o equipamento.</li>
      </ul>

      <p>O sistema de recuperação e separação também merece atenção. Durante a operação, contaminantes, poeira e partículas degradadas precisam ser separados do abrasivo em circulação para manter o processo sob controle.</p>

      <p>Se a fábrica já possui um abrasivo padronizado, essa informação deve ser apresentada durante a especificação do novo equipamento, e não depois.</p>

      <h2 id="defina-o-nivel-de-automacao-a-partir-do-processo">6. Defina o nível de automação a partir do processo</h2>

      <p>Automação não significa apenas adicionar um CLP a uma máquina.</p>

      <p>A pergunta correta é: <strong>quanto da movimentação e do controle do processo precisa ser automatizado para atender a produção desejada?</strong></p>

      <p>É necessário avaliar aspectos como:</p>

      <ul className="tec-article-list">
        <li>Carga manual, mecanizada ou automática.</li>
        <li>Descarga das peças.</li>
        <li>Transporte entre processos.</li>
        <li>Processamento em lote ou contínuo.</li>
        <li>Necessidade de diferentes receitas.</li>
        <li>Integração com equipamentos anteriores e posteriores.</li>
        <li>Repetitividade requerida.</li>
        <li>Frequência de troca de produtos.</li>
        <li>Participação necessária do operador.</li>
      </ul>

      <p>Em uma linha de produção contínua, por exemplo, a forma como as peças entram e saem da máquina pode ser tão importante quanto o próprio sistema de jateamento.</p>

      <p>Já em operações com muitas referências e volumes variáveis, uma solução extremamente dedicada pode reduzir a flexibilidade necessária.</p>

      <p>O objetivo da automação deve ser <strong>melhorar fluxo, repetibilidade e produtividade</strong>, e não apenas aumentar a complexidade do equipamento.</p>

      <h2 id="considere-layout-movimentacao-e-infraestrutura">7. Considere layout, movimentação e infraestrutura</h2>

      <p>A especificação também precisa olhar para fora da cabine de jateamento.</p>

      <p>Entre os fatores que merecem avaliação estão:</p>

      <ul className="tec-article-list">
        <li>Espaço disponível.</li>
        <li>Entrada e saída das peças.</li>
        <li>Equipamentos de movimentação.</li>
        <li>Área necessária para carga e descarga.</li>
        <li>Sistemas de exaustão e coleta de pó.</li>
        <li>Circulação de operadores.</li>
        <li>Acesso para inspeção e manutenção.</li>
        <li>Alimentação elétrica e demais utilidades.</li>
        <li>Integração com a planta existente.</li>
      </ul>

      <p>Requisitos do local de instalação, movimentação de materiais e controle de emissões aparecem entre os critérios utilizados na seleção de sistemas industriais de jateamento.</p>

      <p>Ignorar esses elementos durante o projeto pode resultar em um equipamento que atende tecnicamente a peça, mas dificulta a operação diária da fábrica.</p>

      <h2 id="avalie-o-custo-total-do-processo-nao-apenas-o-investimento-inicial">8. Avalie o custo total do processo, não apenas o investimento inicial</h2>

      <p>Comparar máquinas apenas pelo preço de aquisição pode esconder diferenças importantes no longo prazo.</p>

      <p>Uma análise mais completa deve considerar aspectos como:</p>

      <ul className="tec-article-list">
        <li>Consumo de abrasivo.</li>
        <li>Consumo de energia.</li>
        <li>Peças de desgaste.</li>
        <li>Facilidade de manutenção.</li>
        <li>Disponibilidade de peças de reposição.</li>
        <li>Tempo necessário para intervenções.</li>
        <li>Mão de obra.</li>
        <li>Carga e descarga.</li>
        <li>Produtividade.</li>
        <li>Integração com a produção.</li>
        <li>Riscos de parada.</li>
      </ul>

      <p>Uma solução aparentemente mais simples pode exigir maior intervenção manual. Outra pode ter investimento inicial superior, mas facilitar a integração ou reduzir etapas de movimentação.</p>

      <p>Por isso, a pergunta mais útil não é apenas:</p>

      <blockquote className="tec-article-quote">&quot;Quanto custa a máquina?&quot;</blockquote>

      <p>Mas:</p>

      <blockquote className="tec-article-quote">&quot;Qual configuração entrega o resultado e a capacidade necessários com maior previsibilidade operacional ao longo do processo?&quot;</blockquote>

      <h2 id="quando-um-equipamento-de-jateamento-sob-medida-faz-sentido">9. Quando um equipamento de jateamento sob medida faz sentido?</h2>

      <p>Nem sempre uma máquina padronizada conseguirá combinar todas as características da aplicação.</p>

      <p>Um projeto específico pode ser necessário quando existem, por exemplo:</p>

      <ul className="tec-article-list">
        <li>Peças com dimensões ou pesos fora das configurações convencionais.</li>
        <li>Geometrias de difícil exposição ao abrasivo.</li>
        <li>Exigências particulares de movimentação.</li>
        <li>Necessidade de integração com uma linha existente.</li>
        <li>Elevada variedade de produtos.</li>
        <li>Processos automatizados específicos.</li>
        <li>Limitações físicas de instalação.</li>
        <li>Necessidades particulares de carga e descarga.</li>
      </ul>

      <p>Fabricantes internacionais de sistemas de jateamento destacam que diversas aplicações exigem configurações personalizadas justamente porque tamanho, geometria, método produtivo, movimentação e fluxo variam entre operações.</p>

      <p>Nesses casos, o equipamento deixa de ser apenas uma máquina isolada e passa a ser parte de um <strong>projeto de processo</strong>.</p>

      <h2 id="checklist-quais-informacoes-reunir-antes-de-solicitar-uma-maquina-de-jateamento">Checklist: quais informações reunir antes de solicitar uma máquina de jateamento?</h2>

      <p>Uma especificação inicial mais completa reduz dúvidas e ajuda a engenharia de aplicação a avaliar alternativas.</p>

      <p>Antes de solicitar uma proposta, procure reunir:</p>

      <ul className="tec-article-list">
        <li><strong>Peça:</strong> material, desenho ou foto, dimensões mínimas e máximas, peso, geometria e pontos que precisam ser tratados.</li>
        <li><strong>Produção:</strong> peças/hora, kg/hora, quantidade por turno, número de turnos e tamanho dos lotes.</li>
        <li><strong>Resultado:</strong> condição inicial da superfície, contaminantes a remover, acabamento requerido e processo posterior.</li>
        <li><strong>Abrasivo:</strong> tipo e granulometria atualmente utilizados ou pretendidos.</li>
        <li><strong>Movimentação:</strong> como as peças chegam, são carregadas, processadas e seguem para a próxima operação.</li>
        <li><strong>Automação:</strong> operação manual, semiautomática ou integrada a uma linha.</li>
        <li><strong>Instalação:</strong> espaço disponível, equipamentos de movimentação, infraestrutura e requisitos de exaustão.</li>
        <li><strong>Manutenção:</strong> condições de acesso, disponibilidade desejada e estratégia para peças de desgaste.</li>
      </ul>

      <div className="tec-article-highlight">
        <strong>Por que reunir essas informações?</strong>
        <p>Esse conjunto de dados permite discutir a aplicação antes de discutir simplesmente um modelo de equipamento.</p>
      </div>

      <h2 id="perguntas-frequentes-sobre-escolha-de-maquina-de-jateamento-industrial">Perguntas frequentes sobre escolha de máquina de jateamento industrial</h2>

      <h3>Qual é a melhor máquina de jateamento industrial?</h3>

      <p>Não existe uma única configuração melhor para todas as aplicações. A escolha depende principalmente da peça, volume produtivo, acabamento desejado, abrasivo, movimentação e automação.</p>

      <h3>Máquina de jateamento por turbina ou ar comprimido: qual escolher?</h3>

      <p>Sistemas por turbina costumam ser avaliados para processos produtivos com grande área de exposição e necessidade de capacidade. O ar comprimido oferece maior capacidade de direcionamento do jato e pode atender melhor tratamentos localizados ou geometrias complexas. A decisão final depende da aplicação.</p>

      <h3>O tamanho da peça é suficiente para escolher a máquina?</h3>

      <p>Não. Dimensões e peso são apenas parte da especificação. Geometria, produção, acabamento, abrasivo, forma de movimentação e integração também precisam ser avaliados.</p>

      <h3>O abrasivo deve ser escolhido antes ou depois da máquina?</h3>

      <p>Os dois devem ser analisados em conjunto. Tipo, tamanho, forma e dureza do abrasivo influenciam o resultado do tratamento e precisam ser compatíveis com o sistema de jateamento e recuperação.</p>

      <h3>Quando vale a pena desenvolver uma máquina sob medida?</h3>

      <p>Quando os requisitos de geometria, peso, produtividade, cobertura, movimentação, automação ou integração não são bem atendidos por uma configuração padronizada.</p>

      <h2 id="a-maquina-ideal-comeca-pela-analise-da-aplicacao">A máquina ideal começa pela análise da aplicação</h2>

      <p>Escolher uma <strong>máquina de jateamento industrial</strong> não deveria começar pela comparação de catálogos.</p>

      <p>O ponto de partida é compreender o processo: <strong>o que será jateado, em qual volume, com qual resultado, utilizando qual abrasivo e de que forma as peças precisam circular pela produção</strong>.</p>

      <p>Quando esses dados estão claros, fica mais consistente definir tecnologia de jateamento, movimentação, capacidade, automação e configuração do equipamento.</p>

      <p>E é justamente nessa etapa que uma análise de engenharia pode evitar tanto o subdimensionamento quanto a compra de recursos que a operação não necessita.</p>

      <div className="tec-article-highlight">
        <strong>Está avaliando uma nova máquina de jateamento?</strong>
        <p>Apresente sua aplicação à equipe técnica da TECJATO.</p>
        <p>Informações como desenho ou foto da peça, dimensões, peso, produção esperada, acabamento necessário, abrasivo e nível de automação ajudam nossa equipe a compreender o processo e avaliar a configuração mais adequada.</p>
        <p>Mais do que selecionar um equipamento, a proposta é analisar o jateamento como parte do processo produtivo, considerando produtividade, confiabilidade, manutenção e qualidade do resultado.</p>
      </div>
    </>
  );
}
