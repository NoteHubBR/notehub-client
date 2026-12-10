import { Chat, LowDetailNote } from '@/core';
import { clsx } from 'clsx';
import { Desc, Filter, Item, Line, Toggler } from './elements';
import { useMemo, useState } from 'react';
import { useNotes } from '@/data/hooks';

type Props = React.HTMLAttributes<HTMLElement> & {
    attaching: boolean;
    fileId: Chat['noteId'];
    addFromSuggestion: (note: LowDetailNote) => void;
    addId: (id: LowDetailNote['id']) => void;
}

export const Notes = ({ attaching, fileId, addFromSuggestion, addId, ...rest }: Props) => {

    const { notes } = useNotes();

    const [showHidden, setShowHidden] = useState<boolean>(false);
    const [search, setSearch] = useState<string>('');

    const availableNotes = useMemo(() => {
        if (!notes) return [];
        const query = search.trim().toLowerCase();
        return notes.filter(note => {
            if (note.encrypted) return false;
            if (!showHidden && note.hidden) return false;
            return note.name.toLowerCase().includes(query);
        });
    }, [notes, showHidden, search]);

    const onClick = (note: LowDetailNote) => (_: React.MouseEvent<HTMLButtonElement>) => {
        addFromSuggestion(note);
    }

    return (
        <div
            {...rest}
            className={clsx(
                'absolute -left-2 bottom-[190%]',
                'w-[222px] h-[222px] p-2 rounded-xl',
                'border dark:border-light/10 border-dark/10',
                'flex flex-col gap-2',
                'dark:bg-darker bg-lighter',
                'transition-all duration-[333ms] ease-in-out origin-center',
                attaching
                    ? 'scale-x-100'
                    : 'transition-none scale-x-0 ',
                '',
            )}
        >
            <header className='p-1 flex items-center gap-2'>
                <Desc />
                <Line />
                <Toggler
                    showHidden={showHidden}
                    onClick={() => setShowHidden(prev => !prev)}
                />
            </header>
            <Filter
                value={search}
                onChange={event => setSearch(event.target.value)}
            />
            <ul className='overflow-y-auto overscroll-contain scrollbar-desktop inmd:scrollbar-mobile'>
                {availableNotes.map(note => (
                    <Item
                        key={note.id}
                        disabled={note.id === fileId}
                        onClick={onClick(note)}
                        fileId={fileId}
                        note={note}
                    />
                ))}
            </ul>
        </div>
    )

}