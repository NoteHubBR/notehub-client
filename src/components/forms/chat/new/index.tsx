import { ApiError } from '@/api';
import { clsx } from 'clsx';
import { CreateMessageFormData, createMessageFormSchema, ERROR_REPLIES, FALLBACK_REPLY, handleFieldErrors, Token } from '@/core';
import { FormProvider, useForm } from 'react-hook-form';
import { Header, Input, Submit } from './elements';
import { useApi, useChat } from '@/data/hooks';
import { zodResolver } from '@hookform/resolvers/zod';

type Props = React.FormHTMLAttributes<HTMLFormElement> & {
    token: Token;
    expanded: boolean;
}

export const Form = ({ token, expanded, ...rest }: Props) => {

    const { chatService: { createMessage } } = useApi();
    const {
        addStatus,
        addUserMessage,
        addAssistantMessage,
        addContext,
        addId,
        updatePendingStatus,
        status,
        noteId,
        context,
    } = useChat();

    const createMessageForm = useForm<CreateMessageFormData>({
        resolver: zodResolver(createMessageFormSchema)
    })

    const {
        handleSubmit,
        formState: { isSubmitting },
        setValue,
        setError,
        resetField,
    } = createMessageForm;

    const onSubmit = async (data: CreateMessageFormData): Promise<void> => {
        const msg = data.message;
        resetField('message');
        addUserMessage(msg);
        try {
            const payload = { ...data, noteId, history: context };
            const { message, links } = await createMessage(token.access_token, payload);
            addStatus('online');
            addContext(msg, message);
            addAssistantMessage(message, { links });
        } catch (error) {
            const { response, data } = error as ApiError;
            if (response.status === 400 && Array.isArray(data)) return handleFieldErrors(data, setError);
            const reply = ERROR_REPLIES[response.status] ?? FALLBACK_REPLY;
            if (reply.status) addStatus(reply.status);
            if (reply.clearNoteId) addId(null);
            if (reply.restoreMessage) setValue('message', msg);
            addAssistantMessage(reply.content, { links: [], error: reply.error });
        } finally {
            updatePendingStatus();
        }
    }

    return (
        <FormProvider {...createMessageForm}>
            <form
                {...rest}
                onSubmit={handleSubmit(onSubmit)}
                className={clsx(
                    'p-4',
                    'flex flex-col gap-2',
                    '',
                )}
            >
                <Header expanded={expanded} />
                <Input.Textarea
                    disabled={isSubmitting || status === 'busy' || status === 'offline'}
                    name='message'
                />
                <div className='w-full flex items-center justify-between'>
                    <Input.Counter name='message' />
                    <Input.Error name='message' />
                    <Submit disabled={isSubmitting || status === 'busy' || status === 'offline'} />
                </div>
            </form>
        </FormProvider>
    )

}