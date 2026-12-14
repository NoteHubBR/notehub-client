import { clsx } from 'clsx';
import { Message } from './elements';
import { useChat } from '@/data/hooks';
import React, { useEffect, useRef } from 'react';

type Props = React.HTMLAttributes<HTMLElement> & {
    expanded: boolean;
}

export const Main = ({ expanded, ...rest }: Props) => {

    const { history } = useChat();

    const bottomRef = useRef<HTMLLIElement>(null);

    useEffect(() => {
        if (!expanded || !bottomRef.current) return;
        const element = bottomRef.current.parentElement;
        if (element) element.scrollTo({
            top: element.scrollHeight,
            behavior: 'smooth',
        })
    }, [history, expanded])

    return (
        <main
            {...rest}
            inert={!expanded}
            className={clsx(
                expanded ? 'flex' : 'hidden',
                'relative',
                'min-h-0',
                'flex-1 flex flex-col',
            )}
        >
            <p
                className={clsx(
                    'z-10 absolute left-1/2 -translate-x-1/2 top-2.5',
                    'w-4/5 mx-auto px-4 py-2 rounded-full',
                    'text-center text-xs dark:text-light/75 text-dark/75',
                    'dark:bg-dark bg-light',
                    'transition-colors duration-[333ms] ease-in-out',
                )}
            >
                Conversa não salva. Recarregá-la apagará todo o conteúdo.
            </p>
            <ul className={clsx(
                'overflow-y-auto overscroll-contain scrollbar-desktop',
                'min-h-0 p-3',
                'flex flex-col gap-3',
            )}>
                {history.map((h, idx) => (
                    <React.Fragment key={idx}>
                        <Message
                            key={idx}
                            history={h}
                        />
                        {h.links.length > 0 && h.links.map((l, idx) => (
                            <Message.Link
                                key={idx}
                                link={l}
                            />
                        ))}
                        {h.pending && <Message.Loading />}
                    </React.Fragment>
                ))}
                <li
                    ref={bottomRef}
                    className="list-none"
                    aria-hidden="true"
                />
            </ul>
        </main>
    )

}