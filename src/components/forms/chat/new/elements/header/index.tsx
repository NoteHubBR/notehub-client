'use client';

import { Button } from './button';
import { clsx } from 'clsx';
import { IconFileTextDown, IconFileTextUp } from '@tabler/icons-react';
import { LowDetailNote } from '@/core';
import { Notes } from './notes';
import { useChat } from '@/data/hooks';
import { useEffect, useRef, useState } from 'react';

type Props = React.HTMLAttributes<HTMLSpanElement> & {
    expanded: boolean;
}

export const Header = ({ expanded, ...rest }: Props) => {

    const { addFromSuggestion, addId, notes, noteId } = useChat();

    const [attaching, setAttaching] = useState<boolean>(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    const onClick = (note: LowDetailNote) => (_: React.MouseEvent<HTMLButtonElement>) => {
        if (noteId === note.id) return addId(null);
        return addId(note.id);
    }

    const onSelectNote = (note: LowDetailNote) => {
        addFromSuggestion(note);
        setAttaching(false);
    }

    useEffect(() => setAttaching(false), [expanded]);

    useEffect(() => {
        if (!attaching) return;
        const handleOutsideClick = (event: PointerEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setAttaching(false);
            }
        }
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setAttaching(false);
        }
        document.addEventListener('pointerdown', handleOutsideClick);
        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('pointerdown', handleOutsideClick);
            document.removeEventListener('keydown', handleKeyDown);
        }
    }, [attaching])

    return (
        <header
            {...rest}
            className={clsx(
                'flex items-center gap-2',
            )}
        >
            <div ref={dropdownRef} className='relative'>
                <Button.Attach
                    onClick={() => setAttaching(prev => !prev)}
                />
                <Notes
                    attaching={attaching}
                    fileId={noteId}
                    addFromSuggestion={onSelectNote}
                    addId={addId}
                />
            </div>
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