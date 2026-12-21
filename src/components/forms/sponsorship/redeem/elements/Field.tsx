import { clsx } from 'clsx';

export const Field = ({ className, ...rest }: React.HTMLAttributes<HTMLDivElement>) => (
    <div
        className={clsx(
            'relative p-1.5',
            className
        )}
        {...rest}
    />
)