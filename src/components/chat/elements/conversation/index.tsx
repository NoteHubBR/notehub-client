import { Advisor, List } from './elements';
import { ChatService } from '@/services/chat';
import { clsx } from 'clsx';
import { isSendBlocked, send } from '@/data/actions/chat';
import { Link, scrollTo, Token } from '@/core';
import { pickSuggestions } from './suggestions';
import { useChat, useScreen } from '@/data/hooks';
import React, { useEffect, useRef, useState } from 'react';

type Props = React.HTMLAttributes<HTMLDivElement> & {
    createMessage: ChatService['createMessage'];
    token: Token;
    chat: ReturnType<typeof useChat>;
    expanded: boolean;
    setExpanded: React.Dispatch<React.SetStateAction<boolean>>;
}

export const Conversation = ({ createMessage, token, chat, expanded, setExpanded, ...rest }: Props) => {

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
        <div
            {...rest}
            inert={!expanded}
            role='log'
            className={clsx(
                expanded ? 'flex' : 'hidden',
                'relative',
                'min-h-0',
                'flex-1 flex flex-col',
            )}
        >
            <Advisor>Conversa não salva. Recarregá-la apagará todo o conteúdo.</Advisor>
            <List>
                {history.map((entry, historyIndex) => (
                    <React.Fragment key={historyIndex}>
                        <List.Item.Message
                            history={entry}
                        />
                        {entry.links.map((link, linkIndex) => (
                            <List.Item.Link
                                key={linkIndex}
                                onClick={onLink(link)}
                                link={link}
                            />
                        ))}
                        {entry.pending && <List.Item.Loading />}
                    </React.Fragment>
                ))}
                {history.length <= 1 && suggestions.map(suggestion => (
                    <List.Item.Suggestion
                        key={suggestion}
                        value={suggestion}
                        onClick={onSelect}
                        disabled={isSendBlocked(chat)}
                        suggestion={suggestion}
                    />
                ))}
                <List.Item
                    ref={bottomRef}
                    aria-hidden="true"
                    className="list-none"
                />
            </List>
        </div>
    )

}