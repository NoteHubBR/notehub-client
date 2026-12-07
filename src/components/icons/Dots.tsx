import { clsx } from 'clsx';

const Dot = ({ className, ...rest }: React.HTMLAttributes<HTMLSpanElement>) => (
    <span
        {...rest}
        aria-hidden="true"
        className={clsx(
            'animated-dots',
            className,
        )}
    />
)

export const Dots = ({ className, ...rest }: React.HTMLAttributes<HTMLSpanElement>) => (
    <>
        <Dot className={className} {...rest} />
        <Dot className={className} {...rest} />
        <Dot className={className} {...rest} />
    </>
)