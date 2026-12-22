import { useEffect, useState } from 'react';

export const useChatCountdown = (target: number | null): number | null => {

    const [now, setNow] = useState<number>(() => Date.now());

    useEffect(() => {
        if (target === null) return;
        setNow(Date.now());
        const id = setInterval(() => setNow(Date.now()), 1000);
        return () => clearInterval(id);
    }, [target])

    if (target === null) return null;
    return Math.max(0, Math.ceil((target - now) / 1000));

}