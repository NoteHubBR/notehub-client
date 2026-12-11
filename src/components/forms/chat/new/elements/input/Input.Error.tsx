import { clsx } from 'clsx';
import { CreateMessageFormData } from '@/core';
import { useFormContext } from 'react-hook-form';

type Props = React.HTMLAttributes<HTMLSpanElement> & {
    name: keyof CreateMessageFormData;
}

export const Error = ({ name, ...rest }: Props) => {

    const { formState: { errors } } = useFormContext<CreateMessageFormData>();

    const error = errors[name]?.message;

    if (error) return (
        <span
            {...rest}
            className={clsx(
                'text-sm',
                'dark:text-red-500 text-red-600',
                'transition-colors duration-[333ms] ease-in-out',
            )}
        >
            {error}
        </span>
    )

}