import { useApi } from './useApi';
import { useChat } from './useChat';
import { useEffect } from 'react';

export const useChatHealth = (accessToken: string | null, enabled: boolean) => {

    const { chatService: { health } } = useApi();
    const { status, addRetryAt, addStatus } = useChat();

    const isOnline = status === 'online';

    useEffect(() => {
        if (!enabled || !accessToken || isOnline) return;
        let cancelled = false;
        let timer: ReturnType<typeof setTimeout>;
        const run = async () => {
            let delay = 20_000;
            try {
                const res = await health(accessToken);
                if (cancelled) return;
                addStatus(res.status);
                if (res.status === 'online') {
                    addRetryAt(null);
                    return;
                }
                addRetryAt(Date.now() + res.retryAfterSeconds * 1000);
                delay = Math.max(res.retryAfterSeconds, 5) * 1000;
            } catch {
                if (cancelled) return;
                addStatus('offline');
                addRetryAt(null);
            }
            timer = setTimeout(run, delay);
        }
        run();
        return () => {
            cancelled = true;
            clearTimeout(timer);
        }
    }, [enabled, accessToken, addRetryAt, addStatus, isOnline])

}