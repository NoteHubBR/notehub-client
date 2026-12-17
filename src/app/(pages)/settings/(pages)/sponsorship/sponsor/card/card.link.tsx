import { IconArrowRight } from '@tabler/icons-react';
import NextLink, { LinkProps } from 'next/link';

export const Link = (props: LinkProps) => (
    <NextLink
        {...props}
        className="mt-3 inline-flex items-center gap-1 text-sm font-semibold dark:text-secondary text-primary hover:underline"
    >
        Ver todos os benefícios <IconArrowRight size={16} />
    </NextLink>
)