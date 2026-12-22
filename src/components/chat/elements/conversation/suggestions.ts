const SUGGESTIONS: string[] = [
    'Quem é você, Gent?',
    'Por que uma corva?',
    'O que você sabe fazer?',
    'Como você encontra notas?',
    'Consegue me ajudar a descobrir uma nota?',
    'Me explica uma nota que estou lendo.',
    'Como funciona a privacidade por aqui?',
    'Minhas notas são criptografadas?',
    'Você consegue ler minhas notas ocultas?',
    'Como faço pra personalizar o app?',
    'Quais são os atalhos disponíveis?',
]

export const pickSuggestions = (amount: number): string[] => {
    return [...SUGGESTIONS].sort(() => Math.random() - 0.5).slice(0, amount);
}