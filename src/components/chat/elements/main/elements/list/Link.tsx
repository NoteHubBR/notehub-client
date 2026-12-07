import { clsx } from 'clsx';
import { IconArrowForward } from '@tabler/icons-react';
import NextLink, { LinkProps } from 'next/link';

type Props = Omit<LinkProps, 'href'> & {
    target: string;
}

export const Link = ({ target, ...rest }: Props) => (
    <li className={clsx(
        'w-fit px-2 py-1 rounded-3xl rounded-tl-none',
        'dark:bg-light/5 bg-dark/5',
        'dark:hover:bg-light/10 hover:bg-dark/10',
        '',
    )}>
        <NextLink
            {...rest}
            href={target}
            className='flex items-center gap-1'
        >
            <span>
                <IconArrowForward
                    size={18}
                    className='dark:text-semilight text-semidark'
                />
            </span>
            <span className={clsx(
                'font-semibold text-sm',
                'underline',
                'text-transparent bg-clip-text bg-gradient-to-r',
                'dark:from-secondary dark:to-inverted',
                'from-primary to-inverted',
                'dark:saturate-200 saturate-150',
            )}>
                {target}
            </span>
        </NextLink>
    </li>
)