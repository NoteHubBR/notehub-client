import { clsx } from 'clsx';

type Props = React.HTMLAttributes<HTMLElement> & {
    expanded: boolean;
}

export const Widget = ({ expanded, ...rest }: Props) => (
    <div
        {...rest}
        className={clsx(
            'z-[998]',
            'transform-gpu',
            'overflow-hidden fixed right-4 bottom-4',
            expanded
                ? [
                    'inmd:right-0 inmd:bottom-0',
                    'w-[333px] h-[555px] rounded-xl',
                    'inmd:rounded-none',
                    'inmd:w-full inmd:h-full',
                ]
                : [
                    'inmd:right-4 inmd:bottom-14',
                    'w-[190px] h-[72px] rounded-xl',
                    'inmd:w-[40px] inmd:h-[40px] inmd:rounded-full',
                ],
            'flex flex-col',
            'border dark:border-light/10 border-dark/10',
            'dark:bg-darker bg-lighter',
            'transition-all duration-[333ms] ease-in-out',
            'inmd:transition-none inmd:duration-0',
        )}
    />
)