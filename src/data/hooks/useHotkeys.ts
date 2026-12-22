import { useEffect, useRef } from 'react';

export interface Hotkey {
    /** 'alt+g', 'mod+s', 'mod+alt+c'. `mod` = Ctrl ou Cmd */
    combo: string;
    handler: (e: KeyboardEvent) => void;
    /** Condição para o atalho estar ativo. Default: true */
    when?: boolean;
    /** Default: true */
    preventDefault?: boolean;
}

interface Options {
    /** Usado para pegar o document correto (ex.: janela PiP) */
    ref?: React.RefObject<HTMLElement | null>;
    enabled?: boolean;
}

const matches = (e: KeyboardEvent, combo: string) => {
    const parts = combo.toLowerCase().split('+');
    const key = parts.pop()!;
    const isMod = e.ctrlKey || e.metaKey;
    if (isMod !== parts.includes('mod')) return false;
    if (e.altKey !== parts.includes('alt')) return false;
    if (e.shiftKey !== parts.includes('shift')) return false;
    // e.code é independente de layout e do Alt no Mac (Alt+G vira "©" em e.key)
    return /^[a-z]$/.test(key)
        ? e.code === `Key${key.toUpperCase()}`
        : e.key.toLowerCase() === key;
}

export const useHotkeys = (hotkeys: Hotkey[], { ref, enabled = true }: Options = {}) => {

    const latest = useRef(hotkeys);
    useEffect(() => { latest.current = hotkeys; });

    // Sem array de deps de propósito: re-registra a cada render, o que acompanha mudanças de ownerDocument (PiP).
    // O custo é desprezível.
    useEffect(() => {
        if (!enabled) return;
        const doc = ref?.current?.ownerDocument ?? document;
        const onKeyDown = (e: KeyboardEvent) => {
            for (const h of latest.current) {
                if (h.when === false || !matches(e, h.combo)) continue;
                if (h.preventDefault !== false) e.preventDefault();
                h.handler(e);
                break;
            }
        }
        doc.addEventListener('keydown', onKeyDown);
        return () => doc.removeEventListener('keydown', onKeyDown);
    })

}