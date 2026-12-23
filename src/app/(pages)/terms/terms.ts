type Term = {
    title: string;
    description: string;
}

export const terms: Term[] = [
    {
        title: 'Aceitação dos Termos',
        description: 'Ao acessar ou utilizar o NoteHub ("Plataforma", "Serviço"), você concorda integralmente com estes Termos de Serviço. Caso não concorde com qualquer disposição aqui prevista, você não deve utilizar o Serviço. O uso continuado da Plataforma após eventuais alterações destes Termos constitui aceitação das novas condições.'
    },
    {
        title: 'Descrição do Serviço',
        description: 'O NoteHub é uma plataforma de criação, organização e compartilhamento de notas, com recursos sociais como seguidores, comentários, respostas e reações ("chamas"). Atualmente, a aplicação é disponibilizada apenas em Português (PT-BR) e opera no fuso horário GMT-3. O NoteHub não possui CNPJ registrado, sendo operado por seu(s) responsável(is) de forma independente.'
    },
    {
        title: 'Cadastro e Conta de Usuário',
        description: 'Para utilizar o NoteHub, é necessário criar uma conta com informações verdadeiras e atualizadas. Você é responsável por manter a confidencialidade de suas credenciais e por todas as atividades realizadas em sua conta. Sua senha é armazenada de forma criptografada e nunca será solicitada pela equipe do NoteHub em nenhuma situação. Seu e-mail é visível apenas para você dentro da aplicação e não é compartilhado com terceiros.'
    },
    {
        title: 'Sessões e Dispositivos',
        description: 'Você pode visualizar e gerenciar todos os dispositivos conectados à sua conta em Configurações → Seus dispositivos, podendo desconectar sessões individualmente. Ao atualizar sua senha ou e-mail, é possível optar por desconectar todos os dispositivos, incluindo o atual, ou manter a sessão atual ativa.'
    },
    {
        title: 'Histórico de Alterações',
        description: 'O NoteHub registra todas as alterações relevantes realizadas em sua conta, incluindo senhas anteriores, que permanecem armazenadas de forma criptografada. Em casos de recuperação de conta, as informações fornecidas serão cuidadosamente validadas antes da concessão de acesso.'
    },
    {
        title: 'Uso Aceitável',
        description: 'Ao utilizar o NoteHub, você concorda em não: (i) utilizar a Plataforma para fins ilícitos ou que violem direitos de terceiros; (ii) tentar acessar sem autorização contas, dados ou sistemas de outros usuários; (iii) praticar engenharia reversa ou tentar extrair o código-fonte da Plataforma; (iv) distribuir vírus, malware ou código malicioso; (v) utilizar bots, scrapers ou automações não autorizadas; (vi) praticar spam, assédio ou qualquer conduta abusiva; e (vii) tentar manipular a Gent para obter informações de outros usuários ou burlar suas restrições de acesso. O descumprimento pode resultar em bloqueio, banimento ou encerramento da conta.'
    },
    {
        title: 'Notas e Conteúdo do Usuário',
        description: 'Você mantém os direitos sobre as notas e conteúdos que criar. As notas oferecem suporte a formatação avançada via Markdown. Notas ocultas são visíveis apenas para quem as criou, ainda que contabilizadas na contagem total de notas do perfil. Notas fechadas não recebem novos comentários ou respostas, mas o conteúdo já publicado permanece visível; apenas o autor de um comentário ou resposta pode removê-lo, independentemente do estado da nota.'
    },
    {
        title: 'Privacidade e Visibilidade de Conta',
        description: 'Contas públicas permitem que qualquer pessoa, mesmo sem cadastro, visualize notas (exceto ocultas), reações, seguidores e quem você segue. Contas privadas restringem essa visualização a usuários mútuos — ou seja, com relação bidirecional de seguir-se mutuamente. A mutualidade é o critério utilizado para conceder acesso a perfis privados.'
    },
    {
        title: 'Pesquisas',
        description: 'O histórico de pesquisas realizadas na Plataforma é armazenado localmente no seu navegador. O NoteHub não armazena esse histórico em seus servidores.'
    },
    {
        title: 'Notificações e Feed',
        description: 'Você receberá notificações ao ser seguido, ao ter uma nota comentada ou "inflamada", ou ao receber resposta a um comentário. Atualmente não é possível desativar notificações individualmente. Seu feed reúne atualizações de quem você segue, sendo personalizável por tipo de evento, exigindo ao menos um filtro ativo.'
    },
    {
        title: 'Inscrições e Comunicações por E-mail',
        description: 'Ao se inscrever em um tópico, você passará a receber atualizações por e-mail sobre o conteúdo relacionado. Essas inscrições podem ser canceladas a qualquer momento. O NoteHub não envia spam ou e-mails promocionais, apenas comunicações relacionadas às inscrições ativas.'
    },
    {
        title: 'Patrocínio e Doações',
        description: 'O NoteHub oferece uma funcionalidade opcional de patrocínio, processada via Stripe, na qual o usuário pode contribuir com valor de sua escolha, respeitado o mínimo de R$ 0,50 definido pela política da Stripe. Ao doar a partir desse valor, o usuário se torna patrocinador vitalício, com acesso a: prioridade no atendimento de sugestões e novas funcionalidades; distintivo exclusivo ao lado do nome e no cartão de perfil; avatar animado; upload de imagens em GIF de até 12MB; e acesso à Gent, inteligência artificial pessoal. O status de patrocinador vitalício também pode ser obtido pelo resgate de um código gratuito, quando disponibilizado pelo NoteHub; cada código é de uso único. Está previsto, mas ainda não disponível, um sistema de presentes de patrocínio entre usuários e uma opção para ocultar o distintivo publicamente. Doações têm caráter voluntário e não configuram assinatura com garantia de contraprestação específica além dos benefícios aqui descritos, podendo estes ser alterados a qualquer momento mediante aviso na Plataforma.'
    },
    {
        title: 'Inteligência Artificial (Gent)',
        description: 'A Gent é um recurso automatizado, disponível aos usuários patrocinadores, que auxilia na descoberta e compreensão de notas e funcionalidades. Suas respostas são geradas por modelo de linguagem e podem conter erros ou imprecisões, não devendo ser tratadas como aconselhamento profissional. Você não deve enviar dados sensíveis, confidenciais ou de terceiros nas conversas. Ao anexar uma nota, seu conteúdo, inclusive o de notas ocultas, é lido pela Gent e enviado ao Google, portanto evite anexar notas com informações sensíveis. A indexação de notas depende de ação expressa sua. Os limites de uso, como o tamanho do contexto da conversa, podem ser alterados a qualquer momento. O tratamento dos dados utilizados pela Gent está descrito na Política de Privacidade.'
    },
    {
        title: 'Bloqueio e Banimento',
        description: 'Contas podem ser bloqueadas em razão de conteúdo impróprio, o que impede a atualização de fotos de perfil, ou banidas em casos mais graves de violação destes Termos. O usuário que discordar de um bloqueio ou banimento pode contestar a decisão através do suporte ao usuário.'
    },
    {
        title: 'Denúncias',
        description: 'Uma ferramenta interna de denúncias está em desenvolvimento. Até sua disponibilização, relatos sobre conteúdo ou comportamento impróprio devem ser enviados através do suporte ao usuário.'
    },
    {
        title: 'Exclusão de Conta',
        description: 'A exclusão de conta é definitiva: seus dados pessoais são removidos permanentemente. Notas criadas permanecem visíveis publicamente, exceto notas ocultas ou notas de perfis que eram privados no momento da exclusão, que são apagadas integralmente. Comentários e respostas permanecem visíveis mesmo após a exclusão da conta. Recomenda-se remover manualmente publicações antes de encerrar a conta, caso deseje apagar todo o histórico.'
    },
    {
        title: 'Propriedade Intelectual',
        description: 'A marca "NoteHub", seu design, código-fonte e demais elementos da Plataforma (excluindo o conteúdo criado pelos usuários) pertencem aos responsáveis pelo NoteHub, sendo vedada sua reprodução, distribuição ou uso não autorizado.'
    },
    {
        title: 'Isenção de Garantias e Limitação de Responsabilidade',
        description: 'O NoteHub é fornecido "no estado em que se encontra", sem garantias de disponibilidade ininterrupta ou ausência de erros. Na máxima extensão permitida pela lei, os responsáveis pelo NoteHub não se responsabilizam por danos indiretos, incidentais ou consequenciais decorrentes do uso do Serviço, incluindo eventual perda de dados. Recomenda-se que o usuário mantenha cópias de segurança de conteúdos considerados críticos.'
    },
    {
        title: 'Alterações nos Termos',
        description: 'Estes Termos podem ser atualizados periodicamente. Alterações significativas serão comunicadas através da Plataforma ou por e-mail. O uso continuado do Serviço após a atualização implica concordância com os novos Termos.'
    },
    {
        title: 'Legislação Aplicável',
        description: 'Estes Termos são regidos pelas leis da República Federativa do Brasil, aplicando-se a legislação de defesa do consumidor e de proteção de dados pessoais (LGPD) no que for cabível.'
    },
    {
        title: 'Contato',
        description: 'Em caso de dúvidas sobre estes Termos, entre em contato através do suporte ao usuário.'
    },
]