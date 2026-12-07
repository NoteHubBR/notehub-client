'use client';

import { boolean } from 'zod';
import { Button } from './button';
import { clsx } from 'clsx';
import { IconFileTextDown, IconFileTextUp } from '@tabler/icons-react';
import { Notes } from './notes';
import { useEffect, useState } from 'react';

type Props = React.HTMLAttributes<HTMLSpanElement> & {
    expanded: boolean;
}

export const Header = ({ expanded, ...rest }: Props) => {

    const [file, setFile] = useState<boolean>(false);
    const [attaching, setAttaching] = useState<boolean>(false);

    useEffect(() => setAttaching(false), [expanded]);

    return (
        <header
            {...rest}
            className={clsx(
                'flex items-center gap-3',
                '',
            )}
        >
            <div className='relative'>
                <Button.Attach onClick={() => setAttaching(prev => !prev)} />
                <Notes attaching={attaching} />
            </div>
            <Button.File
                onClick={() => setFile(prev => !prev)}
                icon={file ? IconFileTextDown : IconFileTextUp}
                file={file}
                fileName='file'
            />
        </header>
    )

}