const SUGGESTIONS: string[] = [
    'O que você é?',
    'Por quê da corva?',
    'Quem é você e como pode me ajudar?',
    'Como é a privacidade das minhas notas?',
    'Como é a criptografia?',
    'Você sabe sobre notas ocultas?',
    'Onde troco a cor do app?',
    'Quero que explique uma nota.',
]

export const pickSuggestions = (amount: number): string[] => {
    return [...SUGGESTIONS].sort(() => Math.random() - 0.5).slice(0, amount);
}