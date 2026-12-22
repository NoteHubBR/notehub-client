import { clsx } from 'clsx';
import { useChat } from '@/data/hooks';

type Props = React.HTMLAttributes<HTMLDivElement> & {
    expanded: boolean;
}

const statusColors = {
    online: { outer: 'bg-green-600/50', inner: 'bg-green-600', },
    busy: { outer: 'bg-yellow-600/50', inner: 'bg-yellow-600', },
    offline: { outer: 'bg-red-600/50', inner: 'bg-red-600', },
} as const;

export const Status = ({ expanded, ...rest }: Props) => {

    const { status } = useChat();

    const colors = status
        ? statusColors[status]
        : {
            outer: 'bg-indigo-600/50',
            inner: 'bg-indigo-600',
        }

    return (
        <div
            {...rest}
            aria-hidden="true"
            className={clsx(
                expanded ? 'inmd:flex' : 'inmd:hidden',
                'z-10 absolute right-0 bottom-0',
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
    )

}