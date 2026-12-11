import { clsx } from 'clsx';
import { CreateMessageFormData, createMessageFormSchema, getSchemaStringConstraints } from '@/core';
import { useFormContext, useWatch } from 'react-hook-form';

type Props = React.HTMLAttributes<HTMLSpanElement> & {
    name: keyof Pick<typeof createMessageFormSchema.shape, 'message'>;
}

export const Counter = ({ name, ...rest }: Props) => {

    const { max } = getSchemaStringConstraints(createMessageFormSchema, name);
    const { formState: { errors } } = useFormContext<CreateMessageFormData>();

    const hasError = errors[name];

    const current = useWatch<CreateMessageFormData, typeof name>({
        name,
        defaultValue: rest.defaultValue as string
    }) ?? '';

    if (hasError) return null;

    return (
        <span
            {...rest}
            className={clsx(
                'text-xs',
                'dark:text-midlight/50 text-middark/50',
                'transition-colors duration-[333ms] ease-in-out',
            )}
        >
            {current.length}{'/'}{max}
        </span>
    )

}