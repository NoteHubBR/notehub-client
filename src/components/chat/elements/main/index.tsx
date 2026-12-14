import { Advisor, List } from './elements';
import { clsx } from 'clsx';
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
            <Advisor>Conversa não salva. Recarregá-la apagará todo o conteúdo.</Advisor>
            <List>
                {history.map((h, idx) => (
                    <React.Fragment key={idx}>
                        <List.Item.Message history={h} />
                        {h.links.map((l, idx) => (
                            <List.Item.Link key={idx} link={l} />
                        ))}
                        {h.pending && <List.Item.Loading />}
                    </React.Fragment>
                ))}
                <List.Item
                    ref={bottomRef}
                    aria-hidden="true"
                    className="list-none"
                />
            </List>
        </main>
    )

}