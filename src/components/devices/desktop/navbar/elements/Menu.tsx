'use client';

import { IconMenu2 } from "@tabler/icons-react";
import { useHotkeys, useStore, useUser } from "@/data/hooks";

export const Menu = (props: React.ButtonHTMLAttributes<HTMLButtonElement>) => {

    const { setActions, isMenuOpen } = useStore();
    const { user } = useUser();

    useHotkeys([{
        combo: 'mod+b',
        handler: () => setActions({ isMenuOpen: !isMenuOpen(user) }, user?.username)
    }], { enabled: !!user })

    return (
        <button
            aria-expanded={isMenuOpen(user)}
            className="p-1 rounded-full hover:dark:bg-semilight/10 hover:bg-semidark/10 transition-colors"
            onClick={() => setActions({ isMenuOpen: !isMenuOpen(user) }, user?.username)}
            {...props}
        >
            <IconMenu2 size={30} />
        </button>

    )

}