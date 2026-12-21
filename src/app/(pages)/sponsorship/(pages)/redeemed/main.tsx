import { Card, Countdown, Detail, Details, GoHome, Icon, Navigator, Paragraph, Section, Title } from "../success/elements";
import { IconCash, IconCheck } from "@tabler/icons-react";
import { SVG } from "@/components/svgs";
import { useEffect, useState } from "react";
import { usePref } from "@/data/hooks";
import { useRouter } from "next/navigation";

export const Main = (props: React.HTMLAttributes<HTMLElement>) => {

    const { pref: { useDarkTheme } } = usePref();

    const router = useRouter();

    const [status, setStatus] = useState<'pending' | 'success'>('pending');
    const [countdown, setCountdown] = useState<number>(36);

    useEffect(() => {
        const timer = setTimeout(() => setStatus('success'), 1500);
        return () => clearTimeout(timer);
    }, [])

    useEffect(() => {
        if (status !== 'success') return;
        if (countdown <= 0) {
            router.push('/');
            return;
        }
        const timer = setTimeout(() => setCountdown((prev) => prev - 1), 1000);
        return () => clearTimeout(timer);
    }, [status, countdown, router])

    return (
        <main
            className="w-full h-full dark:bg-darker bg-lighter flex items-center justify-center"
            {...props}
        >
            <SVG.Flare flip className="z-20 absolute opacity-25 pointer-events-none" />
            <GoHome href='/' />
            <Section useDarkTheme={useDarkTheme}>
                <Card>
                    <Icon status={status} />
                    <Title status={status} />
                    <Paragraph status={status} />
                    <Details>
                        <Detail status={status} icon={IconCheck} label="Status" value="Resgatado" />
                        <Detail status={status} icon={IconCash} label="Quantia" value="Grátis" />
                    </Details>
                    <Navigator href='/' status={status} countdown={0} />
                    <Countdown status={status} countdown={{ success: countdown, failed: 0 }} />
                </Card>
            </Section>
        </main>
    )

}