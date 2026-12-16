import { Advisor, List } from './elements';
import { ChatService } from '@/services/chat';
import { clsx } from 'clsx';
import { isSendBlocked, send } from '@/data/actions/chat';
import { Token } from '@/core';
import { pickSuggestions } from './suggestions';
import { useChat } from '@/data/hooks';
import React, { useEffect, useRef, useState } from 'react';

type Props = React.HTMLAttributes<HTMLElement> & {
    createMessage: ChatService['createMessage'];
    token: Token;
    chat: ReturnType<typeof useChat>;
    expanded: boolean;
}

export const Main = ({ createMessage, token, chat, expanded, ...rest }: Props) => {

    const { onMobile } = useScreen();
    const { history } = chat;

    const [suggestions] = useState(() => pickSuggestions(2));
    const bottomRef = useRef<HTMLLIElement>(null);

    const onSelect = (e: React.MouseEvent<HTMLButtonElement>) => {
        const deps = {
            token: token.access_token,
            create: createMessage,
            chat,
        }
        send(deps, e.currentTarget.value);
    }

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
                {history.length <= 1 && suggestions.map(s => (
                    <List.Item.Suggestion
                        key={s}
                        value={s}
                        onClick={onSelect}
                        disabled={isSendBlocked(chat)}
                        suggestion={s}
                    />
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