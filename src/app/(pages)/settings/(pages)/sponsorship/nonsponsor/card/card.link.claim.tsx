import { clsx } from 'clsx';
import { IconGiftFilled } from '@tabler/icons-react';
import NextLink, { LinkProps } from 'next/link';

export const Claim = (props: LinkProps) => (
    <NextLink
        {...props}
        className={clsx(
            'transform-gpu group',
            'w-fit insm:w-full insm:m-0 px-6 py-2 rounded-full',
            'flex items-center insm:justify-center gap-2',
            'bg-light',
            'transition-all ease-linear',
            'hover:drop-shadow-primary',
            'focus-visible:drop-shadow-primary',
        )}
    >
        <span
            className={clsx(
                'order-2',
                'font-playwrite font-semibold text-sm',
                'text-primary',
            )}
        >
            Resgatar
        </span>
        <span
            aria-hidden='true'
            className='order-1'
        >
            <IconGiftFilled
                size={22}
                className='text-primary'
            />
        </span>
    </NextLink>
)