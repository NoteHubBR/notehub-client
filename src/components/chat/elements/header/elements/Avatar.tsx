import { clsx } from 'clsx';
import { useChat } from '@/data/hooks';

const statusColors = {
    online: { outer: 'bg-green-600/50', inner: 'bg-green-600', },
    busy: { outer: 'bg-yellow-600/50', inner: 'bg-yellow-600', },
    offline: { outer: 'bg-red-600/50', inner: 'bg-red-600', },
} as const;

export const Avatar = () => {

    const { status } = useChat();

    const colors = status
        ? statusColors[status]
        : { outer: 'bg-indigo-600/50', inner: 'bg-indigo-600', }

    return (
        <figure
            className={clsx(
                'relative',
                'w-[40px] h-[40px] rounded-full',
                'bg-gradient-to-tr from-primary to-inverted',
            )}
        >
            <div
                aria-hidden="true"
                className={clsx(
                    'absolute right-0 bottom-0',
                    'w-3 h-3 rounded-full',
                    'flex items-center justify-center',
                    colors.outer,
                )}
            >
                <div
                    className={clsx(
                        'w-2 h-2 rounded-full',
                        colors.inner,
                    )}
                />
            </div>
        </figure>
    )

}