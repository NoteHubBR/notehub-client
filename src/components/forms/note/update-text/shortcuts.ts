import { useHotkeys } from '@/data/hooks';
import { useEffect } from "react";

interface ShortcutsProps {
    ref: React.RefObject<HTMLElement | null>;
    isAuthor: boolean;
    isEditing: boolean;
    onFullscreen: () => void;
    onPictureInPicture: () => void;
    onStartDecryption: () => void;
    onStartEdit: () => void;
    onCancel: () => void;
    onDelete: () => void;
    onSave: () => void;
}

export const useShortcuts = ({
    ref,
    isAuthor,
    isEditing,
    onFullscreen,
    onPictureInPicture,
    onStartDecryption,
    onStartEdit,
    onCancel,
    onDelete,
    onSave,
}: ShortcutsProps) => {

    const scrollToNote = () => {
        const noteEl = document.getElementById('note');
        if (noteEl) return noteEl.scrollIntoView({ behavior: "smooth" });
    }

    useHotkeys([
        { combo: 'shift+c', handler: scrollToNote },
        { combo: 'shift+f', handler: onFullscreen },
        { combo: 'shift+x', handler: onPictureInPicture },
        { combo: 'shift+d', handler: onStartDecryption, when: !isEditing },
        { combo: 'mod+e', handler: onStartEdit, when: isAuthor && !isEditing },
        { combo: 'mod+q', handler: onCancel, when: isAuthor && isEditing },
        { combo: 'mod+s', handler: onSave, when: isAuthor && isEditing },
        { combo: 'mod+shift+d', handler: onDelete, when: isAuthor && !isEditing },
    ], { ref })

    useEffect(() => {
        const onBeforeUnload = (e: BeforeUnloadEvent) => { if (isEditing) e.preventDefault(); };
        window.addEventListener('beforeunload', onBeforeUnload);
        return () => window.removeEventListener('beforeunload', onBeforeUnload);
    }, [isEditing])

}