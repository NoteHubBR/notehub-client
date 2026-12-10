import { ApiError } from '@/api';
import { clsx } from 'clsx';
import { CreateMessageFormData, createMessageFormSchema, handleFieldErrors, Token } from '@/core';
import { FormProvider, useForm } from 'react-hook-form';
import { Header, Submit, Textarea } from './elements';
import { useApi, useChat } from '@/data/hooks';
import { zodResolver } from '@hookform/resolvers/zod';

type Props = React.FormHTMLAttributes<HTMLFormElement> & {
    token: Token;
    expanded: boolean;
}

export const Form = ({ token, expanded, ...rest }: Props) => {

    const { chatService: { createMessage } } = useApi();
    const { addStatus, addHistory, updateHistory, addContext, addId, noteId, context } = useChat();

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
        addHistory({
            role: 'USER',
            content: data.message,
            links: [],
            pending: true
        });
        try {
            const payload = { ...data, noteId, history: context };
            const { message, links } = await createMessage(token.access_token, payload);
            addStatus('online');
            addContext(data.message, message);
            addId(null);
            addHistory({
                role: 'ASSISTANT',
                content: message,
                links,
                pending: false,
            });
        } catch (error) {
            const { data } = error as ApiError;
            if (Array.isArray(data)) return handleFieldErrors(data, setError);
        } finally {
            resetField('message');
            updateHistory();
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
                <Textarea name='message' />
                <div className='self-end'>
                    <Submit disabled={isSubmitting} />
                </div>
            </form>
        </FormProvider>
    )

}