import { Chat, LowDetailNote } from '@/core';
import { Dropdown } from '../Dropdown';
import { Filter, Header, List } from './elements';
import { useMemo, useState } from 'react';
import { useNotes } from '@/data/hooks';

type Props = {
    attaching: boolean;
    fileId: Chat['noteId'];
    addFromSuggestion: (note: LowDetailNote) => void;
}

export const Notes = ({ attaching, fileId, addFromSuggestion }: Props) => {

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
        })
    }, [notes, showHidden, search])

    const onClick = (note: LowDetailNote) => (_: React.MouseEvent<HTMLButtonElement>) => {
        addFromSuggestion(note);
    }

    return (
        <Dropdown isOpen={attaching} className='w-[222px] h-[222px]'>
            <Header showHidden={showHidden} setShowHidden={setShowHidden} />
            <Filter value={search} onChange={event => setSearch(event.target.value)} />
            <List>
                {availableNotes.map(note => (
                    <List.Item
                        key={note.id}
                        disabled={note.id === fileId}
                        onClick={onClick(note)}
                        fileId={fileId}
                        note={note}
                    />
                ))}
            </List>
        </Dropdown>
    )

}