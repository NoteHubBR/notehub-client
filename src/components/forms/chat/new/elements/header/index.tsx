'use client';

import { Button } from './button';
import { clsx } from 'clsx';
import { IconFileTextDown, IconFileTextUp } from '@tabler/icons-react';
import { LowDetailNote } from '@/core';
import { Notes } from '../dropdowns';
import { PopoverProvider, PopoverDisclosure } from '@ariakit/react';
import { useChat } from '@/data/hooks';
import { useEffect, useState } from 'react';

type Props = React.HTMLAttributes<HTMLSpanElement> & {
    expanded: boolean;
}

export const Header = ({ expanded, ...rest }: Props) => {

    const { addFromSuggestion, addId, notes, noteId } = useChat();

    const [attaching, setAttaching] = useState<boolean>(false);

    const onClick = (note: LowDetailNote) => (_: React.MouseEvent<HTMLButtonElement>) => {
        if (noteId === note.id) return addId(null);
        return addId(note.id);
    }

    const onSelectNote = (note: LowDetailNote) => {
        addFromSuggestion(note);
        setAttaching(false);
    }

    useEffect(() => setAttaching(false), [expanded]);

    return (
        <header
            {...rest}
            className={clsx(
                'flex items-center gap-2',
            )}
        >
            <PopoverProvider
                open={attaching}
                setOpen={setAttaching}
                placement='top-start'
            >
                <PopoverDisclosure render={<Button.Attach />} />
                <Notes fileId={noteId} addFromSuggestion={onSelectNote} />
            </PopoverProvider>
            {notes && notes.map(note => (
                <Button.File
                    key={note.id}
                    onClick={onClick(note)}
                    icon={note.id === noteId ? IconFileTextDown : IconFileTextUp}
                    file={note}
                    fileId={noteId}
                />
            ))}
        </header>
    )

}