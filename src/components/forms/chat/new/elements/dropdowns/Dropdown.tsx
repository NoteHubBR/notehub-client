import clsx from 'clsx';

type Props = React.HTMLAttributes<HTMLElement> & {
    isOpen: boolean;
}

export const Dropdown = ({ isOpen, className, ...rest }: Props) => (
    <div
        {...rest}
        inert={!isOpen}
        className={clsx(
            'absolute -left-2 bottom-[190%]',
            'p-2 rounded-xl',
            'border dark:border-light/10 border-dark/10',
            'flex flex-col gap-2',
            'dark:bg-darker bg-lighter',
            'transition-all duration-[333ms] ease-in-out origin-center',
            isOpen ? 'scale-x-100' : 'transition-none scale-x-0 ',
            className
        )}
    />
)