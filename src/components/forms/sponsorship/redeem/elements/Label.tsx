import { clsx } from 'clsx';

export const Label = ({ children, ...rest }: React.LabelHTMLAttributes<HTMLLabelElement>) => (
    <>
        <label
            {...rest}
            className={clsx(
                'absolute inset-0',
                'rounded-s-md',
                'border dark:border-middark/50 border-midlight/50',
                'transition-all',
            )}
        />
        <span className={clsx(
            'select-none pointer-events-none',
            'absolute -top-5 left-3',
            'w-fit dark:text-midlight/75 text-middark/75 font-semibold',
            'peer-focus:-top-5 peer-focus:left-0 peer-focus:translate-y-0 peer-focus:text-xs',
            'peer-valid:-top-5 peer-valid:left-0 peer-valid:translate-y-0 peer-valid:text-xs',
            'peer-invalid:top-1/2 peer-invalid:-translate-y-1/2 peer-invalid:text-md',
            'transition-all',
        )}>
            {children}
        </span>
    </>

)