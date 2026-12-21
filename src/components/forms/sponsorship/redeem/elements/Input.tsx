import { clsx } from 'clsx';
import { RedeemFormData } from '@/core';
import { useFormContext } from 'react-hook-form';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    name: keyof RedeemFormData;
}

export const Input = ({ name, ...rest }: InputProps) => {

    const { register, formState: { errors } } = useFormContext();

    const hasError = errors[name];

    return (
        <input
            id={name}
            {...register(name)}
            autoComplete='off'
            autoCorrect='off'
            spellCheck={false}
            required
            className={clsx(
                'peer outline-none z-10 relative',
                'w-full p-1 pl-2',
                'font-semibold',
                'bg-transparent',
                hasError
                    ? 'dark:text-inverted text-inverted'
                    : 'dark:text-midlight text-middark',
            )}
            {...rest}
        />
    )

}