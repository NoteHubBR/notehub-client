import { ChatService } from '@/services/chat';
import { clsx } from 'clsx';
import { CreateMessageFormData, createMessageFormSchema, FieldError, handleFieldErrors, Token } from '@/core';
import { FormProvider, useForm } from 'react-hook-form';
import { Header, Input, Submit } from './elements';
import { isSendBlocked, send } from '@/data/actions/chat';
import { useChat } from '@/data/hooks';
import { useEffect } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';

type Props = React.FormHTMLAttributes<HTMLFormElement> & {
    createMessage: ChatService['createMessage'];
    token: Token;
    chat: ReturnType<typeof useChat>;
    expanded: boolean;
}

export const Form = ({ createMessage, token, chat, expanded, ...rest }: Props) => {

    const createMessageForm = useForm<CreateMessageFormData>({
        resolver: zodResolver(createMessageFormSchema)
    })

    const {
        handleSubmit,
        formState: { isSubmitting, isSubmitSuccessful },
        setValue,
        setError,
        resetField,
        reset,
    } = createMessageForm;

    useEffect(() => {
        if (isSubmitSuccessful) reset(undefined, { keepValues: true })
    }, [isSubmitSuccessful, reset])

    const onSubmit = async (data: CreateMessageFormData): Promise<void> => {
        resetField('message');
        const deps = {
            token: token.access_token,
            create: createMessage,
            chat,
        }
        const msg = data.message;
        const callbacks = {
            onFieldErrors: (errors: FieldError[]) => handleFieldErrors(errors, setError),
            onRestore: () => setValue('message', msg),
        }
        await send(deps, msg, callbacks);
    }

    const isDisabled = isSubmitting || isSendBlocked(chat);
    const isStatusBlocked = chat.status === 'busy' || chat.status === 'offline';

    return (
        <FormProvider {...createMessageForm}>
            <form
                {...rest}
                inert={!expanded}
                onSubmit={handleSubmit(onSubmit)}
                className={clsx(
                    expanded ? 'flex' : 'hidden',
                    'p-4',
                    'flex-col gap-2',
                )}
            >
                <Header expanded={expanded} />
                <Input.Textarea
                    disabled={isDisabled}
                    expanded={expanded}
                    noteId={chat.noteId}
                    name='message'
                />
                <div className='w-full flex items-center justify-between'>
                    {isStatusBlocked
                        ? <Input.Countdown status={chat.status} retryAt={chat.retryAt} />
                        : <Input.Counter name='message' />}
                    <Input.Error name='message' />
                    <Submit disabled={isDisabled} />
                </div>
            </form>
        </FormProvider>
    )

}