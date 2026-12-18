import { Advisor, List } from './elements';
import { ChatService } from '@/services/chat';
import { clsx } from 'clsx';
import { isSendBlocked, send } from '@/data/actions/chat';
import { Link, scrollTo, Token } from '@/core';
import { pickSuggestions } from './suggestions';
import { useChat, useScreen } from '@/data/hooks';
import React, { useEffect, useRef, useState } from 'react';

type Props = React.HTMLAttributes<HTMLElement> & {
    createMessage: ChatService['createMessage'];
    token: Token;
    chat: ReturnType<typeof useChat>;
    expanded: boolean;
    setExpanded: React.Dispatch<React.SetStateAction<boolean>>;
}

export const Main = ({ createMessage, token, chat, expanded, setExpanded, ...rest }: Props) => {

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

    const onLink = (link: Link) => (e: React.MouseEvent<HTMLAnchorElement>) => {
        scrollTo(link.target)(e);
        if (onMobile) setExpanded(false);
    }

    useEffect(() => {
        if (!expanded || !bottomRef.current) return;
        const element = bottomRef.current.parentElement;
        if (element) element.scrollTo({
            top: element.scrollHeight,
            behavior: history.at(-1)?.pending ? 'auto' : 'smooth',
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
                        <List.Item.Message
                            history={h}
                        />
                        {h.links.map((l, idx) => (
                            <List.Item.Link
                                key={idx}
                                onClick={onLink(l)}
                                link={l}
                            />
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