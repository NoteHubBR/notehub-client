'use client';

import { clsx } from 'clsx';
import { Conversation, Header, Separator, Widget } from './elements';
import { Form } from '../forms';
import { useAnimationControls, useDragControls } from 'motion/react';
import { useApi, useChat, useChatHealth, useHotkeys, useUser } from '@/data/hooks';
import { useEffect, useRef, useState } from 'react';

export const Chat = () => {

    const { chatService: { createMessage } } = useApi();
    const { token, user } = useUser();
    const chat = useChat();

    const eligible = !!(token && user && (user.dev || user.sponsor));

    useChatHealth(token ? token.access_token : null, eligible);
    useHotkeys([{
        combo: 'shift+g',
        handler: () => setExpanded(prev => !prev)
    }], { enabled: eligible })

    const [expanded, setExpanded] = useState<boolean>(false);

    const constraintsRef = useRef<HTMLDivElement>(null);
    const dragControls = useDragControls();
    const position = useAnimationControls();

    useEffect(() => {
        position.start({ x: 0, y: 0 });
    }, [expanded, position])

    if (token && user && (user.dev || user.sponsor)) return (
        <div
            ref={constraintsRef}
            className={clsx(
                'fixed z-[998] pointer-events-none',
                expanded
                    ? 'inset-4 inmd:inset-0'
                    : 'inset-4 inmd:bottom-14',
            )}
        >
            <Widget
                expanded={expanded}
                drag
                dragControls={dragControls}
                dragListener={false}
                dragConstraints={constraintsRef}
                dragElastic={0}
                dragMomentum={false}
                animate={position}
            >
                <Header
                    expanded={expanded}
                    setExpanded={setExpanded}
                    onPointerDown={event => dragControls.start(event)}
                />
                <Conversation
                    createMessage={createMessage}
                    token={token}
                    chat={chat}
                    expanded={expanded}
                    setExpanded={setExpanded}
                />
                <Separator expanded={expanded} />
                <Form.Chat.New
                    createMessage={createMessage}
                    token={token}
                    chat={chat}
                    expanded={expanded}
                />
            </Widget>
        </div>
    )

    return null;

}