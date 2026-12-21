import { RedeemFormData } from '@/core';
import { useFormContext } from 'react-hook-form';

interface ErrorProps extends React.HTMLAttributes<HTMLSpanElement> {
    name: keyof RedeemFormData;
}

export const Error = ({ name, ...rest }: ErrorProps) => {

    const { formState: { errors } } = useFormContext();

    const error = errors[name]?.message;

    if (error) return (
        <span
            data-testid={`error-${name}`}
            className='absolute top-[110%] left-0 font-medium text-sm text-inverted'
            {...rest}
        >
            {error.toString()}
        </span>
    )

    return null;

}