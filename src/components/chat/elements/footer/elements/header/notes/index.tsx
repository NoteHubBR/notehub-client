import { clsx } from 'clsx';
import { Desc, Filter, Item, Line, Toggler } from './elements';

type Props = React.HTMLAttributes<HTMLElement> & {
    attaching: boolean;
}

export const Notes = ({ attaching, ...rest }: Props) => (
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
            <Toggler />
        </header>
        <Filter />
        <ul
            className='overflow-y-auto overscroll-contain scrollbar-desktop inmd:scrollbar-mobile'
        >
            <Item note='test' />
            <Item note='test' />
            <Item note='test' />
            <Item note='test' />
            <Item note='test' />
        </ul>
    </div>
)