export interface Link {
    id: string;
    label: string;
}

export interface Item {
    id: string;
    keywords: string[];
    question: string;
    answer: React.ReactNode;
    links?: Link[];
    useSupport?: boolean;
    new?: boolean;
}

export const items: Item[] = [
    {
        id: 'gentia',
        keywords: [
            'ai', 'ia', 'inteligência', 'artificial',
            'gent', 'gentia', 'gentio',
            'corva', 'corvinha', 'corvinho',
            'crow', 'raven', 'agent', 'agente',
            'chat', 'assistant', 'assistente',
        ],
        question: 'Gent IA',
        answer: (
            <div className='[&_strong]:font-semibold [&_strong]:text-inverted [&_span]:text-primary'>
                <p>
                    A <strong>Gent</strong> é a inteligência artificial pessoal
                    dos usuários patrocinadores do projeto. Treinada para interpretar
                    as informações públicas disponíveis no aplicativo, ela auxilia na
                    descoberta, compreensão e recomendação de notas, esclarece dúvidas
                    gerais e apresenta rotas e funcionalidades disponíveis.
                </p>
                <br />
                <p>
                    Sua janela de contexto comporta até 10 conversas, com um limite
                    de 5 respostas e 5 perguntas. Esse contexto é temporário e
                    reiniciado sempre que a página é atualizada. A <strong>IA</strong> foi instruída
                    a não fornecer informações sobre outros usuários.
                </p>
                <br />
                <p>
                    A <strong>Agente</strong> não possui acesso prévio a notas ocultas
                    ou criptografadas. Quando uma nota recebe algum desses atributos,
                    seu conteúdo é removido dos vetores de incorporação utilizados
                    pela inteligência artificial, impedindo sua recuperação por
                    meio da busca semântica. Ao anexar uma nota ao chat, porém,
                    a <strong>Gent</strong> lê o conteúdo dela, inclusive o de notas ocultas que sejam suas,
                    e o envia ao Google. No caso de notas criptografadas, ela recebe apenas o conteúdo cifrado,
                    sem conseguir interpretá-lo.
                </p>
                <br />
                <p>
                    A <strong>Corvinha</strong> também respeita a lei de mutualidade
                    aplicada aos relacionamentos privados. O acesso a notas
                    compartilhadas em perfis privados considera o identificador
                    único do usuário que realiza a consulta, preservando a
                    reciprocidade das relações e impedindo que usuários não
                    mútuos acessem conteúdos que não lhes foram disponibilizados.
                </p>
                <br />
                <p>
                    A <strong>Gent</strong> permite indexar notas de duas naturezas:
                    notas públicas de outros usuários e notas pessoais. Em ambos os
                    casos, a indexação depende de uma ação explícita, não ocorrendo
                    automaticamente pela simples navegação no aplicativo.
                </p>
                <br />
                <p>
                    Para <span>notas públicas de outros usuários</span>, é necessário
                    estar na rota da respectiva nota para que a opção de indexação
                    seja disponibilizada. Ainda assim, sua execução depende da
                    seleção expressa dessa opção pelo usuário. Apenas visitar
                    a nota não concede à <strong>Gent</strong> acesso ao seu conteúdo.
                </p>
                <br />
                <p>
                    Para <span>notas pessoais</span>, existem duas possibilidades:
                    a indexação pode ser solicitada a partir da própria rota da nota
                    ou por meio do botão específico de indexação, disponível
                    independentemente da navegação até ela.
                </p>
                <br />
                <p>
                    Durante o processamento, a <strong>Gent</strong> tem acesso
                    ao conteúdo da nota para realizar sua interpretação e indexação.
                    Concluída a operação, esse acesso temporário é encerrado.
                    Notas ocultas ou criptografadas não têm seu conteúdo incorporado
                    aos vetores de busca, preservando sua restrição de acesso.
                </p>
                <br />
                <p>
                    Para gerar as respostas, suas mensagens e os trechos de notas usados como
                    contexto são enviados ao <strong>Google</strong> (Gemini API). Atualmente utilizamos
                    o plano gratuito, em que o Google pode usar esse conteúdo para melhorar seus produtos
                    e revisores humanos podem lê-lo. Evite compartilhar dados sensíveis ou de terceiros.
                </p>
            </div>
        ),
        links: [{ id: 'sponsors', label: 'Patrocinador' }],
        new: true
    },
    {
        id: 'sponsors',
        keywords: [
            'sponsors', 'sponsor', 'sponsorship', 'patrocinador',
            'patrocinadores', 'patrocínio', 'patrocionio', 'patrocinar',
            'apoiar', 'apoio', 'doação', 'doar',
            'verificado', 'premium', 'gif', 'distintivo', 'badge',
            'gent', 'gentia',
        ],
        question: 'Patrocinador',
        answer: (
            <>
                <p>
                    Usuários que colaborarem com o aplicativo ou doarem a partir de <strong>R$ 0,50</strong> ao projeto se tornam patrocinadores vitalícios,
                    com acesso a benefícios exclusivos.
                </p>
                <br />
                <p>Benefícios de patrocinador:</p>
                <br />
                <ul>
                    <li>
                        • Acesso à Gent IA
                    </li>
                    <li>
                        • Prioridade no atendimento de sugestões e novas funcionalidades
                    </li>
                    <li>
                        • Distintivo exclusivo ao lado do nome e no cartão de perfil
                    </li>
                    <li>
                        • Upload de imagens GIF até 12MB
                    </li>
                </ul>
                <br />
                <p>Em breve:</p>
                <br />
                <ul>
                    <li className="dark:text-midlight/50 text-middark/50">
                        • Sistema de presentes de patrocínio entre usuários
                    </li>
                    <li className="dark:text-midlight/50 text-middark/50">
                        • Opção para ocultar o distintivo de patrocinador publicamente
                    </li>
                </ul>
            </>
        ),
        links: [{ id: 'gentia', label: 'Gent IA' }],
        new: true
    },
    {
        id: 'shortcuts',
        keywords: ['atalho', 'atalhos', 'shortcuts', 'teclas',],
        question: 'Atalhos',
        answer: (
            <>
                <p>
                    Os atalhos do teclado permitem navegar e interagir com a aplicação de forma mais eficiente.
                    Diálogos para confirmação de ação não aparecem quando um atalho é utilizado, portanto, tenha cuidado ao utilizá-los.
                </p>
                <br />
                <p>Atalhos disponíveis: <strong className='font-medium dark:text-middark text-midlight'>
                    mod = Ctrl/Cmd
                </strong>
                </p>
                <ul className='list-disc list-inside my-2 [&_strong]:dark:text-secondary [&_strong]:text-primary'>
                    <li>{'(Global)'} {'(Patrocinador)'} <strong>Shift + G</strong> {'->'} controlar chat</li>
                    <li>{'(Global)'} <strong>Mod + B</strong> {'->'} controlar barra lateral</li>
                    <li>{'(Nota)'} <strong>Shift + C</strong> {'->'} centralizar</li>
                    <li>{'(Nota)'} <strong>Shift + F</strong> {'->'} tela Cheia</li>
                    <li>{'(Nota)'} <strong>Shift + X</strong> {'->'} picture-in-Picture</li>
                    <li>{'(Nota)'} <strong>Shift + D</strong> {'->'} descriptografar</li>
                    <li>{'(Nota)'} <strong>Mod + E</strong> {'->'} editar</li>
                    <li>{'(Nota)'} {'(Editando)'} <strong>Mod + Q</strong> {'->'} cancelar edição</li>
                    <li>{'(Nota)'} {'(Editando)'} <strong>Mod + S</strong> {'->'} salvar edição</li>
                    <li>{'(Nota)'} <strong>Mod + Shift + D</strong> {'->'} deletar</li>
                </ul>
            </>
        ),
        new: true
    },
    {
        id: 'language',
        keywords: ["language", "idioma", "linguagem", "português", "portugues", "tempo", "gmt", "hora"],
        question: 'Idioma',
        answer: <>Atualmente, a aplicação está disponível apenas em Português (PT-BR) e opera no fuso horário GMT-3.</>
    },
    {
        id: 'security',
        keywords: ["security", "segurança", "seguranca", "senha", "email", "conta"],
        question: 'Segurança',
        answer: (
            <>
                <p>
                    Nós não temos acesso à sua senha, pois ela é armazenada de forma criptografada em nosso banco de dados. Nunca
                    solicitaremos sua senha em nenhuma situação.
                </p>
                <br />
                <p>
                    O seu e-mail é visível apenas para você dentro da aplicação e não é compartilhado com terceiros.
                </p>
            </>
        )
    },
    {
        id: 'sessions',
        keywords: ["sessions", "sessões", "sessoes", "dispositivos", "conexão", "conectados", "conta", "senha", "email"],
        question: 'Sessões',
        answer: (
            <>
                <p>
                    Sessões representam os dispositivos conectados à sua conta.
                    Você pode visualizar todas as sessões ativas em <strong>Configurações → Seus dispositivos</strong>,
                    onde é possível desconectar sessões individualmente.
                </p>
                <br />
                <p>
                    Ao atualizar sua senha ou email, você pode escolher desconectar
                    todos os dispositivos, incluindo o atual. Caso queira permanecer
                    conectado no dispositivo atual, marque a opção <strong>manter sessão atual</strong> —
                    ela só tem efeito quando <strong>desconectar todas</strong> estiver habilitada.
                </p>
            </>
        )
    },
    {
        id: 'delete',
        keywords: ["delete", "excluir", "apagar", "conta", "remoção", "remover", "cancelar"],
        question: 'Exclusão da conta',
        answer: (
            <>
                <p>
                    A exclusão de conta é definitiva: seus dados pessoais serão removidos permanentemente, mas notas criadas
                    (exceto ocultas; em perfis privados, todas são apagadas), comentários e respostas permanecerão visíveis.
                </p>
                <br />
                <p>
                    Caso deseje apagar completamente seu histórico, recomendamos excluir manualmente suas publicações antes
                    de encerrar a conta.
                </p>
            </>
        )
    },
    {
        id: 'history',
        keywords: ["history", "histórico", "historico", "dados", "alterações", "alteracoes", "mudanças", "mudancas"],
        question: 'Histórico',
        answer: (
            <>
                <p>
                    Registramos todas as alterações realizadas em sua conta. As senhas antigas também ficam criptografadas, garantindo
                    total segurança.
                </p>
                <br />
                <p>
                    Em caso de recuperação de conta, validaremos cuidadosamente todas as informações antes de conceder acesso.
                </p>
            </>
        )
    },
    {
        id: 'searches',
        keywords: ["searches", "pesquisas", "buscas", "procura", "consultas"],
        question: 'Pesquisas',
        answer: (
            <>
                <p>
                    Todas as suas pesquisas são armazenadas localmente no seu navegador.
                    Não armazenamos o histórico de pesquisa em nossos servidores.
                </p>
            </>
        )
    },
    {
        id: 'privacy',
        keywords: ["privacy", "privacidade", "visibilidade", "conta", "perfil", "privado", "privar"],
        question: 'Privacidade',
        answer: (
            <>
                <p>
                    Quando sua conta está pública, todos podem visualizar suas notas, suas chamas, seus seguidores
                    e quem você segue — salvo notas ocultas — mesmo aqueles que não possuem uma conta.
                </p>
                <br />
                <p>
                    Quando sua conta está privada, apenas mútuos podem visualizar suas notas, suas chamas, seus seguidores
                    e quem você segue — salvo notas ocultas.
                </p>
                <br />
                <p>
                    A <strong>Gent</strong> respeita essas configurações: só acessa notas públicas ou de
                    perfis privados com os quais haja mutualidade. Notas ocultas só são acessadas se você
                    mesmo as anexar a uma conversa.
                </p>
            </>
        )
    },
    {
        id: 'mutuals',
        keywords: ["mutuals", "mútuos", "iguais", "relação", "relacao", "relacionamento"],
        question: 'Mútuos',
        answer: (
            <>
                <p>
                    Um usuário é considerado mútuo quando existe uma relação bidirecional: ambos seguem-se mutuamente.
                </p>
                <br />
                <p>
                    Valorizamos a reciprocidade como critério de igualdade. Por isso, a mutualidade é fundamental para que
                    um perfil privado possa ser acessado.
                </p>
            </>
        )
    },
    {
        id: 'notes',
        keywords: ["notes", "notas", "texto", "edição", "visualizar", "visualização", "preview", "markdown", "html", "editor", "formatar", "formatação", "format"],
        question: 'Notas',
        answer: (
            <>
                <p>
                    As notas oferecem suporte a formatação avançada, permitindo
                    criar conteúdos mais organizados e fáceis de visualizar.
                </p>

                <br />

                <p>
                    Para conhecer todas as opções de formatação disponíveis, visite
                    <a
                        href="https://markdown-it.github.io/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ml-1 font-semibold text-primary"
                    >
                        markdown-it
                    </a>.
                </p>
            </>
        )
    },
    {
        id: 'encryptedNotes',
        keywords: ['encryptednotes', 'encrypted', 'secret', 'passphrase', 'notes', 'notas', 'criptografadas', 'criptografia', 'segurança', 'segredo', 'secreta', 'senha'],
        question: 'Notas criptografadas',
        answer: (
            <>
                <p>
                    Notas criptografadas são públicas por padrão. Quando também são ocultas, tornam-se notas fantasmas.
                    Seu conteúdo é protegido por um segredo e só pode ser acessado por quem o possui.
                    A criptografia é realizada localmente no navegador.
                </p>

                <br />

                <p>
                    O segredo não é armazenado nem transmitido aos nossos servidores ou logs.
                    Caso seja perdido, o conteúdo não poderá ser recuperado.
                    Recomendamos armazená-lo em local seguro.
                </p>
            </>
        ),
    },
    {
        id: 'hiddenNotes',
        keywords: ['hiddennotes', 'hidden', 'notes', 'notas', 'ocultas', 'privadas', 'blur', 'borrado', 'desfoque', 'revelar', 'longpress'],
        question: 'Notas ocultas',
        answer: (
            <>
                <p>
                    Notas ocultas são visíveis apenas para quem as criou e não são contabilizadas na contagem total de notas do perfil.
                </p>
                <br />
                <p>
                    Nas listagens, o conteúdo de uma nota oculta aparece desfocado para evitar exposição acidental.
                    Para revelá-lo, mantenha o clique (ou o toque) pressionado sobre a nota. Repetir este processo aplicará o desfoque outra vez.
                    Ao soltar, a nota não é aberta.
                </p>
                <br />
                <p>
                    Notas ocultas não são indexadas pela Gent. Porém, se você anexar uma nota oculta a uma
                    conversa, o conteúdo dela será lido pela Gent e enviado ao Google para gerar a resposta.
                </p>
            </>
        ),
    },
    {
        id: 'ghostNotes',
        keywords: [
            'encryptednotes', 'encrypted', 'secret', 'passphrase', 'notes', 'notas', 'criptografadas', 'criptografia', 'segurança', 'segredo', 'secreta', 'senha',
            'hiddennotes', 'hidden', 'notes', 'notas', 'ocultas', 'privadas',
            'ghostnotes', 'ghost', 'notes', 'notas', 'fantasmas',
        ],
        question: 'Notas fantasmas',
        answer: (
            <>
                <p>
                    Notas fantasmas são notas que são, ao mesmo tempo, <strong>ocultas</strong> e <strong>criptografadas</strong>.
                    Elas seguem as regras de ambos os tipos: consulte <em>Notas ocultas</em> e <em>Notas criptografadas</em> para mais detalhes.
                </p>
                <br />
                <p>
                    No seu perfil, elas aparecem em um filtro próprio ("fantasmas") e não são listadas junto com as notas ocultas ou criptografadas.
                </p>
            </>
        ),
    },
    {
        id: 'closedNotes',
        keywords: ["closednotes", "closed", "notes", "notas", "fechadas", "trancadas", "bloqueadas"],
        question: 'Notas fechadas',
        answer: (
            <>
                <p>
                    Não é possível adicionar novos comentários ou respostas a notas fechadas. Comentários e respostas feitos
                    enquanto a nota estava aberta permanecem mesmo após o fechamento.
                </p>
                <br />
                <p>
                    Apenas o autor do comentário ou da resposta pode removê-los, independentemente do estado da nota.
                </p>
            </>
        )
    },
    {
        id: 'notifications',
        keywords: ["notifications", "notificações", "notificacoes", "alertas", "sino", "mensagens"],
        question: 'Notificações',
        answer: (
            <>
                <p>
                    Você recebe notificações quando alguém te segue, comenta ou inflama sua nota, ou responde a um comentário seu.
                </p>
                <br />
                <p>
                    Atualmente, não é possível desativar notificações individualmente, mas estamos trabalhando para oferecer
                    controles personalizados em breve.
                </p>
            </>
        )
    },
    {
        id: 'feed',
        keywords: ["feed", "início", "inicio", "principal", "central", "home", "dashboard"],
        question: 'Feed',
        answer: (
            <>
                <p>
                    Seu feed reúne atualizações de usuários que você segue, incluindo novas notas criadas,
                    notas curtidas, comentários realizados e novos seguidores.
                </p>
                <br />
                <p>
                    Você também pode personalizar o conteúdo exibido ativando ou desativando cada tipo de evento
                    nas opções de filtro do feed. Atualmente, é necessário manter ao menos um filtro ativado,
                    portanto não é possível desabilitar completamente o feed.
                </p>
            </>
        )
    },
    {
        id: 'subscriptions',
        keywords: ["subscriptions", "inscrição", "inscrições", "inscrito", "tópico", "email", "notificações", "notificacoes"],
        question: 'Inscrição',
        answer: (
            <>
                <p>
                    Ao se inscrever em um tópico, você passará a receber atualizações por e-mail sobre o que for mais relevante para você.
                </p>
                <br />
                <p>
                    Essas atualizações são importantes para que você acompanhe novidades e melhorias do serviço.
                    Recomendamos que mantenha suas inscrições ativas, mas você pode cancelá-las a qualquer momento.
                </p>
                <br />
                <p>
                    Não enviamos spam nem e-mails promocionais — apenas informações úteis e relacionadas aos tópicos escolhidos.
                </p>
            </>
        )
    },
    {
        id: 'report',
        keywords: ["repots", "denúncias", "denuncias", "avisar", "suporte"],
        question: 'Denúncia',
        answer: (
            <>
                <p>
                    Em breve, disponibilizaremos uma ferramenta interna para denúncias de usuários.
                </p>
                <br />
                <p>
                    Enquanto isso, envie seu relato pelo suporte ao usuário.
                </p>
                <br />
            </>
        ),
        useSupport: true
    },
    {
        id: 'blocked',
        keywords: ["blocked", "block", "bloqueio", "bloqueado", "proibido", "excluido", "apagado", "cancelado", "silenciado", "suporte"],
        question: 'Bloqueio',
        answer: (
            <>
                <p>
                    Um usuário bloqueado não pode atualizar fotos do perfil, o bloqueio é devido à conteúdo impróprio.
                </p>
                <br />
                <p>
                    Caso discorde de um bloqueio, entre em contato com o suporte ao usuário para contestação.
                </p>
                <br />
            </>
        ),
        useSupport: true
    },
    {
        id: 'ban',
        keywords: ["ban", "banir", "banido", "banimento", "excluído", "excluido", "apagado", "cancelado", "silenciado", "suporte"],
        question: 'Banimento',
        answer: (
            <>
                <p>
                    Caso discorde de um banimento, entre em contato com o suporte ao usuário para contestação.
                </p>
                <br />
            </>
        ),
        useSupport: true
    },
    {
        id: 'other',
        keywords: ["others", "outras", "outros", "suporte", "email", "mensagem"],
        question: 'Outra',
        answer: (
            <>
                <p>
                    Não encontrou o que procura? Fale conosco pelo suporte ao usuário.
                </p>
                <br />
            </>
        ),
        useSupport: true
    }
]