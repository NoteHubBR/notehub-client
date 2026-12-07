import { clsx } from 'clsx';
import { Message } from './elements';

const lorem = `Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Repellat provident consequatur minima possimus dolor, iste nemo!
            Sapiente molestiae aperiam dolorem?
            Tempore esse quos, ullam enim ad quam officiis officia?
            Minus?`

export const Main = () => (
    <main
        className={clsx(
            'relative',
            'min-h-0',
            'flex-1 flex flex-col',
            '',
        )}
    >
        <p
            className={clsx(
                'absolute left-1/2 -translate-x-1/2 top-2.5',
                'w-4/5 mx-auto px-4 py-2 rounded-full',
                'text-center text-xs dark:text-light/75 text-dark/75',
                'dark:bg-dark bg-light',
                'transition-colors duration-[333ms] ease-in-out',
                '',
            )}
        >
            Conversa não salva. Recarregá-la apagará todo o conteúdo.
        </p>
        <ul className={clsx(
            'overflow-y-auto overscroll-contain scrollbar-desktop',
            'min-h-0 p-3',
            'flex flex-col gap-3',
            '',
        )}>
            <Message isResponse msg={lorem} />
            <Message msg={'Oi'} />
            <Message isResponse msg={'Oi'} />
            <Message.Link target='notehub/nota' />
            <Message.Link target='notehub/tutorial' />
            <Message msg={'Ei'} />
            <Message.Loading />
        </ul>
    </main>
)