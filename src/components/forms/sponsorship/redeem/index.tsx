import { ApiError } from '@/api';
import { Element } from './elements';
import { FormProvider, useForm } from 'react-hook-form';
import { handleFieldErrors, RedeemFormData, redeemFormSchema, Token } from '@/core';
import { useApi, useUser } from '@/data/hooks';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';

interface FormProps extends React.FormHTMLAttributes<HTMLFormElement> {
    token: Token | null
}

export const Form = ({ token, ...rest }: FormProps) => {

    const { sponsorshipService: { redeemSponsorship }, withProgress } = useApi();
    const qc = useQueryClient();
    const { updateUser } = useUser();

    const redeemForm = useForm<RedeemFormData>({
        resolver: zodResolver(redeemFormSchema),
        defaultValues: { code: '' },
    })

    const { handleSubmit, setError } = redeemForm;

    const [isPending, setIsPending] = useState<boolean>(false);
    const router = useRouter();

    const onSubmit = async (data: RedeemFormData): Promise<void> => {
        if (!token) return;
        try {
            setIsPending(true);
            await withProgress(() => redeemSponsorship(token.access_token, data));
            await qc.invalidateQueries({ queryKey: ['searchUsers'] });
            updateUser({ sponsor: true });
            return router.push('/sponsorship/redeemed');
        } catch (error) {
            const { data } = error as ApiError;
            if (Array.isArray(data)) return handleFieldErrors(data, setError);
        } finally {
            setIsPending(false);
        }
    }

    const { Field, Input, Label, Error, Icon, Button } = Element;

    return (
        <FormProvider {...redeemForm}>
            <form
                {...rest}
                noValidate
                onSubmit={handleSubmit(onSubmit)}
                className='flex flex-col gap-6 '
            >
                <fieldset className='mt-2 flex items-center'>
                    <Field>
                        <Input name='code' />
                        <Label htmlFor='code'>Código</Label>
                        <Error name='code' />
                    </Field>
                    <Icon />
                </fieldset>
                <Button disabled={isPending}>Resgatar</Button>
            </form>
        </FormProvider>
    )

}