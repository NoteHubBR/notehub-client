'use client';

import { clsx } from 'clsx';
import { Footer, Header, Main } from './elements';
import { useState } from 'react';

export const Chat = () => {

    const [expanded, setExpanded] = useState<boolean>(false);

    return (
        <div
            className={clsx(
                'z-[999]',
                'overflow-hidden fixed right-3 bottom-3',
                'inmd:right-1 inmd:bottom-12',
                'rounded-xl',
                expanded
                    ? [
                        'w-[333px] h-[555px] insm:w-full insm:h-full',
                        'insm:right-0 insm:bottom-0 insm:rounded-none',
                    ]
                    : [
                        'w-[190px] h-[72px]',
                    ],
                'border dark:border-light/10 border-dark/10',
                'dark:bg-darker bg-lighter',
                'transition-all duration-[333ms]',
                'flex flex-col',
                '',
            )}
        >
            <Header
                expanded={expanded}
                setExpanded={setExpanded}
            />
            <Main />
            <hr className='w-[90%] m-auto border-t dark:border-light/10 border-dark/20' />
            <Footer expanded={expanded} />
        </div >
    )

}