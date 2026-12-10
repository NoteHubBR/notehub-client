import { clsx } from 'clsx';
import { IconEye, IconEyeClosed } from '@tabler/icons-react';

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
    showHidden: boolean;
}

export const Toggler = ({ showHidden, ...rest }: Props) => (
    <button
        {...rest}
        type='button'
        className={clsx(
            'p-1 rounded-full',
            'dark:text-midlight text-middark',
            'dark:hover:bg-light/5 hover:bg-dark/5',
        )}
    >
        {showHidden
            ? <IconEye size={18} />
            : <IconEyeClosed size={18} />
        }
    </button>
)