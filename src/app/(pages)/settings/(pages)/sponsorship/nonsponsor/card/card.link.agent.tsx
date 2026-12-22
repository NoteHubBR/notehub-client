import { clsx } from 'clsx';
import { IconArrowRight } from '@tabler/icons-react';
import NextLink, { LinkProps } from 'next/link';

export const Agent = (props: LinkProps) => (
    <NextLink
        {...props}
        className={clsx(
            'transform-gpu group',
            'w-fit insm:w-full ml-auto insm:m-0 px-6 py-2 rounded-full',
            'flex items-center insm:justify-center gap-2',
            'bg-dark',
            'transition-all ease-linear',
            'hover:drop-shadow-primary',
            'focus-visible:drop-shadow-primary',
        )}
    >
        <span
            className={clsx(
                'order-1',
                'font-playwrite font-semibold text-sm',
                'text-light',
            )}
        >
            Corvinha <strong className='font-bold text-inverted'>Gent IA</strong>
        </span>
        <span
            aria-hidden='true'
            className={clsx(
                'order-2',
                'group-hover:translate-x-2',
                'group-focus-visible:translate-x-2',
                'transition-transform duration-[333ms] ease-in-out',
            )}>
            <IconArrowRight
                size={18}
                className='text-light'
            />
        </span>
    </NextLink>
)