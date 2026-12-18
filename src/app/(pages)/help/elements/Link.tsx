import { clsx } from 'clsx';
import { IconArrowForward } from '@tabler/icons-react';
import { Link as ItemLink } from '../items';
import { scrollTo } from '@/core';
import NextLink, { LinkProps } from 'next/link';

type Props = Omit<LinkProps, 'href'> & {
    link: ItemLink
}

export const Link = ({ link, ...rest }: Props) => (
    <NextLink
        {...rest}
        href={'/help'}
        onClickCapture={scrollTo(link.id)}
        className={clsx(
            'first-of-type:mt-4 my-1',
            'font-medium text-sm text-primary',
            'flex items-center gap-1',
            'hover:underline',
            'transition-all',
        )}
    >
        <span><IconArrowForward size={18} /></span>
        <span>{link.label}</span>
    </NextLink>
)