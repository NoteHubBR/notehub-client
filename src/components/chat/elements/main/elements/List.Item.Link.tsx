import { clsx } from 'clsx';
import { IconArrowForward } from '@tabler/icons-react';
import { Link as ChatLinkProps, scrollTo } from '@/core';
import NextLink, { LinkProps } from 'next/link';

type Props = Omit<LinkProps, 'href'> & {
    link: ChatLinkProps;
}

export const Link = ({ link, ...rest }: Props) => {

    const { type, target } = link;

    const hrefMap: Record<ChatLinkProps['type'], string> = {
        HELP: '/help',
        ROUTE: `${target}`,
        NOTE: `/${target}`,
    }

    const href = hrefMap[type];

    const textMap: Record<ChatLinkProps['type'], string> = {
        HELP: `help/${target}`,
        ROUTE: `${target === '/' ? 'home' : target.slice(1)}`,
        NOTE: `${target}`,
    }

    const text = textMap[type];

    return (
        <li className={clsx(
            'w-fit px-2 py-1 rounded-3xl rounded-tl-none',
            'dark:bg-light/5 bg-dark/5',
            'dark:hover:bg-light/10 hover:bg-dark/10',
        )}>
            <NextLink
                {...rest}
                href={href}
                onClickCapture={scrollTo(target)}
                className='flex items-center gap-1'
            >
                <span aria-hidden='true'>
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
                    {text}
                </span>
            </NextLink>
        </li>
    )

}