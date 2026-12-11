import { clsx } from 'clsx';
import { CreateMessageFormData, createMessageFormSchema, getSchemaStringConstraints } from '@/core';
import { useFormContext } from 'react-hook-form';

type Props = React.ComponentProps<'textarea'> & {
    name: keyof typeof createMessageFormSchema.shape;
}

export const Textarea = ({ name, onKeyDown, ...rest }: Props) => {

    const { register, formState: { isSubmitting } } = useFormContext<CreateMessageFormData>();
    const { max } = getSchemaStringConstraints(createMessageFormSchema, name);

    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        onKeyDown?.(e);
        if (e.defaultPrevented) return;
        if (e.key !== 'Enter' || e.shiftKey || e.nativeEvent.isComposing) return;
        if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
        e.preventDefault();
        if (isSubmitting) return;
        e.currentTarget.form?.requestSubmit();
    }

    return (
        <label
            className={clsx(
                'block w-full cursor-text px-1.5 py-2',
                'border-b dark:border-light/10 border-dark/20',
            )}
        >
            <span className='sr-only'>Mensagem</span>
            <textarea
                rows={1}
                placeholder='Sua pergunta...'
                {...rest}
                {...register(name)}
                onKeyDown={handleKeyDown}
                maxLength={max}
                spellCheck={false}
                autoComplete='off'
                autoCorrect='off'
                autoCapitalize='off'
                className={clsx(
                    'resize-none outline-none [field-sizing:content]',
                    'overflow-y-auto scrollbar-desktop inmd:scrollbar-mobile',
                    'min-h-[1lh] max-h-[4lh] w-full',
                    'font-medium text-sm',
                    'dark:text-semilight text-semidark',
                    'dark:placeholder:text-semilight/50 placeholder:text-semidark/50',
                    'bg-transparent',
                )}
            />
        </label>
    )

}