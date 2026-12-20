import { clsx } from 'clsx';

type Props = React.HTMLAttributes<HTMLHRElement> & {
    expanded: boolean;
}

export const Separator = ({ expanded, className, ...rest }: Props) => (
    <hr
        {...rest}
        className={clsx(
            expanded ? 'block' : 'hidden',
            'w-[90%] inmd:w-[95%] m-auto',
            'border-t dark:border-light/10 border-dark/20',
            className,
        )}
    />
)