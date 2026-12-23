import { scrollTo } from '@/core';
import Link from 'next/link';

export type ReleaseEntryType = 'sec' | 'feat' | 'fix' | 'docs' | 'style' | 'refactor' | 'perf' | 'test' | 'chore';

export interface ReleaseEntry {
    type: ReleaseEntryType;
    pr: number;
    merged?: boolean;
    hash: string;
    desc: React.ReactNode;
}

export interface Release {
    id: string;
    version: string;
    date: string;
    scope: 'server' | 'client' | 'server & client';
    title: string;
    summary: string;
    entries: ReleaseEntry[];
}

export const releases: Release[] = [
    {
        id: '23',
        version: 'v4',
        date: '22/12/26 9:23',
        scope: 'server & client',
        title: 'Dezembro 22, 2026',
        summary: 'Gent IA',
        entries: [
            {
                type: 'feat',
                pr: 25,
                merged: true,
                hash: '92be78b652f8b6f55a517a36e3e784002b50c83f',
                desc: 'Agora é possível se tornar patrocinador através de um código de resgate.'
            },
            {
                type: 'feat',
                pr: 25,
                merged: true,
                hash: 'f17ee7345873037ad91b1a09f663c44d37bbd69b',
                desc: (
                    <>
                        Patrocinadores agora têm acesso à corvinha Gent IA, nossa inteligência artificial.
                        Ela auxilia na descoberta, compreensão e recomendação de notas, esclarece dúvidas
                        gerais e apresenta rotas e funcionalidades disponíveis.
                        <br />
                        <br />
                        <Link
                            href='/help'
                            onClick={scrollTo('gentia')}
                            className='underline dark:text-secondary text-primary'
                        >
                            Saiba mais
                        </Link>
                    </>
                )
            },
        ]
    },
    {
        id: '22',
        version: 'v3.7.1',
        date: '26/11/26 17:22',
        scope: 'client',
        title: 'Novembro 26, 2026',
        summary: 'Notas borradas e fantasmagóricas',
        entries: [
            {
                type: 'feat',
                pr: 37,
                merged: true,
                hash: '1d9308f0f5fc8fc9b8cf877740b7d4022d97f3dc',
                desc: 'Notas que são ao mesmo tempo criptografadas e ocultas agora são chamadas de fantasmas: \nNão aparecem em listagens públicas e têm o conteúdo protegido por segredo. \nE você pode filtrá-las pelo tipo "fantasmas" no seu perfil.'
            },
            {
                type: 'feat',
                pr: 37,
                merged: true,
                hash: '93aa3cd35ecd37661c3a6a73093a3b0091f9d885',
                desc: 'Agora é possível inflamar notas ocultas.'
            },
            {
                type: 'style',
                pr: 37,
                merged: true,
                hash: '02fb7de221575fc39de06c3e4d48324afb08c6a3',
                desc: 'Notas criptografadas, ocultas e fantasmas agora têm um destaque visual próprio na listagem do seu perfil.'
            },
            {
                type: 'style',
                pr: 37,
                merged: true,
                hash: 'fb57ce0bad703168af041847cd05a86e75022bd0',
                desc: (
                    <>
                        Notas ocultas agora aparecem desfocadas nas listagens e na barra lateral.
                        Na página de perfil basta manter o clique ou toque pressionado sobre a nota para revelar o conteúdo borrado.
                        <br />
                        <br />
                        <Link
                            href='/help'
                            onClick={scrollTo('hiddenNotes')}
                            className='underline dark:text-secondary text-primary'
                        >
                            Saiba mais
                        </Link>
                    </>
                )
            },
        ]
    },
    {
        id: '21',
        version: 'v3.7',
        date: '10/11/26 15:59',
        scope: 'client',
        title: 'Novembro 10, 2026',
        summary: 'Notas criptografadas com age-encryption',
        entries: [
            {
                type: 'sec',
                pr: 35,
                merged: true,
                hash: 'c5dd1aa06cfe9effa20e0f6d6d3bada7b8a7b18f',
                desc: 'Novo sistema de criptografia de notas baseado em frase-senha. O conteúdo é criptografado e descriptografado diretamente no seu navegador, então só quem tem a frase-senha consegue ler.'
            },
            {
                type: 'sec',
                pr: 35,
                merged: true,
                hash: 'f93055f325613e919f98fd26efff21532baa3494',
                desc: 'Agora é possível criptografar uma nota já na criação, definindo uma frase-senha no formulário de nova nota.'
            },
            {
                type: 'sec',
                pr: 35,
                merged: true,
                hash: '08282389bace32c93edb42775920985033ef4816',
                desc: 'Notas criptografadas exigem a frase-senha para serem lidas. Qualquer pessoa com acesso à frase-senha correta pode descriptografá-la.'
            },
            {
                type: 'sec',
                pr: 35,
                merged: true,
                hash: '5198cfb0c1319e2e142c54d68b98264b5f6a1cbc',
                desc: 'Adicione ou remova a criptografia de uma nota existente a qualquer momento, nas configurações da nota.'
            },
            {
                type: 'feat',
                pr: 35,
                merged: true,
                hash: 'a839d90600fb29a057498cbe8e80772a04fa5601',
                desc: 'Novo atalho de teclado para descriptografar uma nota rapidamente.'
            },
            {
                type: 'feat',
                pr: 35,
                merged: true,
                hash: 'b134bbd31c33308be20ff72194f88b4933914704',
                desc: (
                    <>
                        A página de ajuda ganhou duas novas seções:
                        <br />
                        <br />
                        <Link
                            href='/help'
                            onClick={scrollTo('shortcuts')}
                            className='underline dark:text-secondary text-primary'
                        >
                            Atalhos
                        </Link>,
                        <Link
                            href='/help'
                            onClick={scrollTo('encryptedNotes')}
                            className='ml-1 underline dark:text-secondary text-primary'
                        >
                            Notas criptografadas
                        </Link>
                    </>
                )
            },
        ]
    },
    {
        id: '20',
        version: 'v3.6.2',
        date: '13/10/26 8:57',
        scope: 'client',
        title: 'Outubro 13, 2026',
        summary: 'Janela flutuante e tela cheia',
        entries: [
            {
                type: 'style',
                pr: 34,
                merged: true,
                hash: 'c95245ca2d68f9cb739a638f4408bf3202d1fe2b',
                desc: 'A responsividade do cabeçalho da nota foi melhorada.'
            },
            {
                type: 'feat',
                pr: 34,
                merged: true,
                hash: 'a8e03648ca28ba3434f7d73643222e959688525e',
                desc: 'Agora é possível abrir uma nota em uma janela flutuante, que fica sobre as outras janelas e aplicativos. Disponível apenas em navegadores com suporte (como Chrome e Edge); nos demais, o botão não é exibido.\n\nAlt+X → Janela flutuante'
            },
            {
                type: 'feat',
                pr: 34,
                merged: true,
                hash: '873f7d0b8ea91e1f7748ebe5641b2cefd785b66d',
                desc: 'Agora é possível ler uma nota em tela cheia, sem distrações e com o texto ocupando toda a largura da tela.\n\nAlt+Z → Tela cheia'
            }
        ]
    },
    {
        id: '19',
        version: 'v3.6.1',
        date: '30/9/26 9:51',
        scope: 'client',
        title: 'Setembro 30, 2026',
        summary: 'Rascunhos automáticos',
        entries: [
            {
                type: 'feat',
                pr: 33,
                merged: true,
                hash: '508165560cb3046c864e29a47bc772459047d93f',
                desc: 'Ao sair da edição de uma nota sem salvar, o conteúdo agora é guardado automaticamente como rascunho no navegador. Ao reabrir a nota, restaure-o pelo botão de rascunhos.\n\n· Cada conta tem seus próprios rascunhos.\n· Máximo de 3 rascunhos por conta.\n· O rascunho é salvo 500 ms após a última alteração.\n· Ficam apenas neste navegador: não são sincronizados entre dispositivos e se perdem se os dados do navegador forem limpos.'
            },
            {
                type: 'fix',
                pr: 33,
                merged: true,
                hash: 'ea19036c3c65a9ba8300cc3416ab297325ca8175',
                desc: 'Renomear uma nota agora redireciona para o novo endereço, em vez de manter a URL antiga.'
            },
            {
                type: 'fix',
                pr: 33,
                merged: true,
                hash: '873ef5e2b942ed9e7eb2a7c3171280d64a4aef4c',
                desc: 'Atualizar o perfil agora também atualiza o autor das suas notas, evitando links com o username antigo.'
            }
        ]
    },
    {
        id: '18',
        version: 'v3.1',
        date: '18/9/26 9:48',
        scope: 'server & client',
        title: 'Setembro 18, 2026',
        summary: 'Endereço próprio para notas',
        entries: [
            {
                type: 'feat',
                pr: 22,
                merged: true,
                hash: '6311fa25c86e767c084e47475f69e263b2c45d48',
                desc: 'Cada nota agora tem um endereço próprio e fácil de compartilhar.'
            },
            {
                type: 'feat',
                pr: 22,
                merged: true,
                hash: 'b6514ef35170a0a5c6680cc334afae072afec5b0',
                desc: 'Não é mais possível criar duas notas com o mesmo nome na mesma conta.'
            },
        ]
    },
    {
        id: '17',
        version: 'v3.5.3',
        date: '24/7/26 10:26',
        scope: 'client',
        title: 'Julho 24, 2026',
        summary: 'FPS Performance',
        entries: [
            {
                type: 'perf',
                pr: 30,
                merged: true,
                hash: '6213df07f22a25f5ea4beac7b753be9799706f55',
                desc: 'Avatares animados (GIF) enviados na edição de perfil agora são convertidos em vídeo, reduzindo o tamanho do arquivo e o consumo de dados.'
            },
            {
                type: 'perf',
                pr: 30,
                merged: true,
                hash: '755136e3f46518cc2e1e5d41770e5e7488735766',
                desc: 'Avatares em vídeo pausam automaticamente quando menos de 25% deles está visível na tela, economizando processamento e bateria.'
            },
            {
                type: 'perf',
                pr: 30,
                merged: true,
                hash: '0b8665d49ef47e2bf654f6331f407d03cd3bf815',
                desc: 'Sombras projetadas foram substituídas por bordas sutis em toda a interface, reduzindo o custo de renderização.'
            },
        ]
    },
    {
        id: '16',
        version: 'v3.0.2',
        date: '13/7/26 9:49',
        scope: 'server',
        title: 'Julho 13, 2026',
        summary: 'Autorizações abertas',
        entries: [
            {
                type: 'feat',
                pr: 19,
                merged: true,
                hash: 'f6e04bd0f37055062e858b46f2246bd931e38ad1',
                desc: 'Agora é possível entrar com Google ou GitHub usando o mesmo e-mail de uma conta já existente, sem perder dados. Além disso, uma conta pode ter mais de um provedor vinculado ao mesmo tempo.'
            }
        ]
    },
    {
        id: '15',
        version: 'v3.0',
        date: '1/6/26 9:34',
        scope: 'server',
        title: 'Junho 1, 2026',
        summary: 'Novo Feed',
        entries: [
            {
                type: 'feat',
                pr: 27,
                merged: true,
                hash: 'c6cb87969723edef59d77818486fe976e91fc2f7',
                desc: 'Novo Feed de atividades com fan-out, filtros por evento e suporte a privacidade de perfil.'
            }
        ]
    },
    {
        id: '14',
        version: 'v3.0',
        date: '7/5/26 8:26',
        scope: 'client',
        title: 'Maio 7, 2026',
        summary: 'Visualização e edição de notas com Markdown',
        entries: [
            {
                type: 'feat',
                pr: 23,
                hash: 'b3d0eb0e1f52ed776ba4e02a62ea695d471d625f',
                desc: 'Novo componente de preview com renderização Markdown, suporte a plugins estendidos (emojis, footnotes, tabelas, containers, highlight de código) e estilização completa com dark mode reativo.'
            },
            {
                type: 'feat',
                pr: 23,
                hash: '2fc44c24358e6e0a3848b33821bd94abf6a78726',
                desc: 'Substituição da área de texto simples por editor CodeMirror com syntax highlighting, undo/redo nativo, multi-cursor, indentação por Tab, autocomplete para tags e tema reativo ao dark mode.'
            }
        ]
    },
    {
        id: '13',
        version: 'v2.3.1',
        date: '30/4/26 8:36',
        scope: 'client',
        title: 'Abril 30, 2026',
        summary: 'Atalhos de teclado',
        entries: [
            {
                type: 'feat',
                pr: 22,
                hash: '99dd2ebaf6ee7d7731521d660e8a562efda8ddc7',
                desc: 'Atalhos de teclado para autores e navegação global:\n\nAlt+C → Centralizar nota\nCtrl+E → Iniciar edição\nCtrl+Q → Cancelar edição\nCtrl+S → Salvar edição (instantâneo)\nCtrl+D → Excluir nota (instantâneo)'
            }
        ]
    },
    {
        id: '12',
        version: 'v2.2',
        date: '24/4/26 9:05',
        scope: 'server',
        title: 'Abril 24, 2026',
        summary: 'Gerenciamento de dispositivos',
        entries: [
            {
                type: 'sec',
                pr: 16,
                hash: '8e29bac12d3b60a07e1d35c1c615498020d17303',
                desc: 'Implementado gerenciamento de sessões ativas com informações de dispositivo, navegador, sistema operacional e localização aproximada. A lista de sessões é protegidas por senha com suporte a desconexão individual.'
            }
        ]
    },
    {
        id: '11',
        version: 'v2.1',
        date: '15/4/26 9:17',
        scope: 'server',
        title: 'Abril 15, 2026',
        summary: 'Gerenciamento de sessões',
        entries: [
            {
                type: 'sec',
                pr: 15,
                hash: '7e8113afdc67d22cd066dd538bd7d1049416f202',
                desc: 'Implementado gerenciamento de sessões para permitir que os usuários revoguem sessões ativas ao alterar campos sensíveis, aumentando a segurança e o controle sobre suas contas.'
            },
            {
                type: 'feat',
                pr: 14,
                hash: '06be91ba916d776ec7f4b1f17ff69c4d52b78584',
                desc: 'Adicionada nova badge para desenvolvedores, exibida ao lado do nome de usuário, destacando a contribuição para o projeto.'
            }
        ]
    },
    {
        id: '10',
        version: 'v2.0.3',
        date: '25/3/26 9:56',
        scope: 'server',
        title: 'Março 25, 2026',
        summary: 'Login com username ou email',
        entries: [
            {
                type: 'feat',
                pr: 13,
                hash: 'ac24db97461c65863bc75def6092c741fcb71e01',
                desc: 'Autenticação flexível com suporte a username ou email no campo identifier.'
            }
        ]
    },
    {
        id: '9',
        version: 'v2.1',
        date: '10/3/26 4:04',
        scope: 'client',
        title: 'Março 10, 2026',
        summary: 'Cache para consultas',
        entries: [
            {
                type: 'perf',
                pr: 16,
                hash: 'b6a8efa5ff0b052413fea843f37faa57284913bf',
                desc: 'Cache de dados do usuário após a primeira consulta.'
            },
            {
                type: 'perf',
                pr: 16,
                hash: '53cca526a9f5f63dc728bbc69bfbce3b641add51',
                desc: 'Cache de notas após a primeira consulta.'
            },
            {
                type: 'perf',
                pr: 16,
                hash: 'b47a0c26f384fb1b19185d3d25704c9762728c82',
                desc: 'Cache de comentários de notas após a primeira consulta.'
            },
            {
                type: 'perf',
                pr: 16,
                hash: 'e29bf174cb1972e23c1340978a9fe53b27a44ca8',
                desc: 'Cache de respostas de comentários após a primeira consulta.'
            },
            {
                type: 'perf',
                pr: 16,
                hash: '287030b24b5d59954316f97faf3006b48be7caa9',
                desc: 'Cache de resultados de busca após a primeira consulta.'
            },
        ]
    },
    {
        id: '8',
        version: 'v2.0.4',
        date: '27/2/26 10:49',
        scope: 'client',
        title: 'Fevereiro 27, 2026',
        summary: 'Copiar e baixar notas',
        entries: [
            {
                type: 'feat',
                pr: 15,
                hash: '6b4b681fd35e6202b15eb0a4471c7e084b7b3375',
                desc: 'Adicionadas opções para copiar e baixar o conteúdo de uma nota.'
            }
        ]
    },
    {
        id: '7',
        version: 'v2.0.2',
        date: '5/1/26 10:35',
        scope: 'server',
        title: 'Janeiro 5, 2026',
        summary: 'Proteção contra DDoS',
        entries: [
            {
                type: 'sec',
                pr: 12,
                hash: '1465edae93f75675eb6e9892c47305b6244b9b85',
                desc: 'Implementada proteção contra ataques DDoS por meio de rate limiting baseado em IP, aumentando a resiliência da aplicação contra requisições excessivas.'
            }
        ]
    },
    {
        id: '6',
        version: 'v2.0.1',
        date: '17/12/25 11:24',
        scope: 'server',
        title: '17 de Dezembro de 2025',
        summary: 'Correção de segurança e restrição de cosméticos.',
        entries: [
            {
                type: 'fix',
                pr: 10,
                hash: '19d3b3446a3a9803742be8330b36530dd3c912bc',
                desc: 'Corrigida vulnerabilidade na API que permitia o uso de avatares animados (.gif) por usuários sem assinatura de patrocinador'
            }
        ]
    },
    {
        id: '5',
        version: 'v2.0',
        date: '12/12/25 14:11',
        scope: 'server',
        title: 'Dezembro 12, 2025',
        summary: 'Doação via Stripe',
        entries: [
            {
                type: 'feat',
                pr: 9,
                hash: '8ff970d89f8c453fef9ae20d3b526efd8cbced34',
                desc: 'Adicionado sistema de doação via Stripe.'
            }
        ]
    },
    {
        id: '4',
        version: 'v1.7',
        date: '8/10/25 14:45',
        scope: 'server',
        title: 'Outubro 8, 2025',
        summary: 'Inscrições de usuários e notificações por e-mail baseadas em tópicos',
        entries: [
            {
                type: 'feat',
                pr: 5,
                hash: '2c76f18eec1aa1871a7a61998d393f9520f620cb',
                desc: 'Adicionada coleção de inscrições aos usuários.'
            },
            {
                type: 'feat',
                pr: 5,
                hash: '2c76f18eec1aa1871a7a61998d393f9520f620cb',
                desc: 'Implementado suporte para ativar ou remover inscrições de tópicos.'
            }
        ]
    },
    {
        id: '3',
        version: 'v1.6.1',
        date: '29/09/25 10:56',
        scope: 'server',
        title: 'Setembro 29, 2025',
        summary: 'Suporte a nomes de usuários no estilo GitHub com hífen',
        entries: [
            {
                type: 'fix',
                pr: 4,
                hash: '3e4ce2bc9ce9d2ea8fce92bcf0af8e5225ac05b8',
                desc: 'Permitido hífen na atualização de nome de usuário.'
            }
        ]
    },
    {
        id: '2',
        version: 'v1.6',
        date: '26/09/25 14:00',
        scope: 'server',
        title: 'Setembro 26, 2025',
        summary: 'Melhorias na segurança de imagem e no suporte ao perfil.',
        entries: [
            {
                type: 'feat',
                pr: 3,
                hash: 'aabd422c07ca4c839d2696ebb525417df9744c4d',
                desc: 'Permitido a remoção da capa do perfil.'
            },
            {
                type: 'feat',
                pr: 3,
                hash: 'bc1678ec66c91e6747673a625331f1a4253210c8',
                desc: 'Implementado bloqueio para usuários que enviarem imagens impróprias. Usuários bloqueados não podem atualizar as imagens do perfil.'
            }
        ]
    },
    {
        id: '1',
        version: 'v1.5',
        date: '17/09/25 12:34',
        scope: 'server',
        title: 'Setembro 17, 2025',
        summary: 'Melhorias para usuários vindos de aplicações externas.',
        entries: [
            {
                type: 'sec',
                pr: 2,
                hash: '11ce75c0f4d3cc93519daf73da4a487e48a38f0c',
                desc: 'Usuários vindos de aplicações externas podem trocar o email vinculado a conta.'
            },
            {
                type: 'feat',
                pr: 2,
                hash: '8245608e75dfcbe31b9b1a6f1203f3a0eb1a0985',
                desc: 'Liberada a exclusão de conta para usuários vindos de aplicações externas.'
            }
        ]
    }
]