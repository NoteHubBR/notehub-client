'use client';

import { Form } from '../forms';
import { Header, Main, Separator, Widget } from './elements';
import { useState } from 'react';
import { useUser } from '@/data/hooks';

export const Chat = () => {

    const { token, user } = useUser();

    const [expanded, setExpanded] = useState<boolean>(false);

    if (token && user && (user.dev || user.sponsor)) return (
        <Widget expanded={expanded}>
            <Header expanded={expanded} setExpanded={setExpanded} />
            <Main expanded={expanded} />
            <Separator expanded={expanded} />
            <Form.Chat.New token={token} expanded={expanded} />
        </Widget >
    )

    return null;

}