import { clsx } from 'clsx';
import { Popover } from '@ariakit/react';

type Props = React.HTMLAttributes<HTMLDivElement>;

export const Dropdown = ({ className, ...rest }: Props) => (
    <Popover
        {...rest}
        gutter={36}
        className={clsx(
            'z-[998]',
            'p-2 rounded-xl',
            'border dark:border-light/10 border-dark/10',
            'flex flex-col gap-2',
            'dark:bg-darker bg-lighter',
            'opacity-0 translate-y-3',
            'data-[enter]:opacity-100 data-[enter]:translate-y-0',
            'transition-all duration-[333ms] ease-in-out',
            className
        )}
    />
)