import { useApi } from './useApi';
import { useChat } from './useChat';
import { useEffect } from 'react';

export const useChatHealth = (accessToken: string | null, enabled: boolean) => {

    const { chatService: { health } } = useApi();
    const { status, addRetryAt, addStatus } = useChat();

    const isOnline = status === 'online';

    useEffect(() => {
        if (!enabled || !accessToken || isOnline) return;
        let isCancelled = false;
        let retryTimer: ReturnType<typeof setTimeout>;
        const checkHealth = async () => {
            let delay = 20_000;
            try {
                const healthStatus = await health(accessToken);
                if (isCancelled) return;
                addStatus(healthStatus.status);
                if (healthStatus.status === 'online') {
                    addRetryAt(null);
                    return;
                }
                addRetryAt(Date.now() + healthStatus.retryAfterSeconds * 1000);
                delay = Math.max(healthStatus.retryAfterSeconds, 5) * 1000;
            } catch {
                if (isCancelled) return;
                addStatus('offline');
                addRetryAt(null);
            }
            retryTimer = setTimeout(checkHealth, delay);
        }
        checkHealth();
        return () => {
            isCancelled = true;
            clearTimeout(retryTimer);
        }
    }, [enabled, accessToken, addRetryAt, addStatus, isOnline])

}