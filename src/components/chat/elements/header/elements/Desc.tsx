import { clsx } from 'clsx';

type Props = React.HTMLAttributes<HTMLDivElement> & {
    expanded: boolean;
}

export const Desc = ({ expanded, ...rest }: Props) => (
    <div
        {...rest}
        className={clsx(
            expanded ? 'inmd:block' : 'inmd:hidden',
            'whitespace-nowrap flex-1 flex flex-col',
            'transition-colors duration-[333ms] ease-in-out',
        )}
    >
        <p className={clsx(
            'font-medium text-xs',
            'dark:text-light/50 text-dark/50',
            'transition-all duration-[666ms] ease-in-out origin-left',
            expanded
                ? 'h-auto scale-100'
                : 'transition-none h-0 scale-0',
        )}>
            Fale com a
        </p>
        <p className='font-medium text-base dark:text-lighter/75 text-darker/75'>
            Gent IA
        </p>
    </div>
)