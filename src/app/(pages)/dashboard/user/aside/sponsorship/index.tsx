import { Card } from './card';
import { scrollTo } from '@/core';
import { useUser } from '@/data/hooks';

interface SponsorshipProps {
    isSponsorshipInviteAllowed: boolean;
}

export const Sponsorship = ({ isSponsorshipInviteAllowed }: SponsorshipProps) => {

    const { user } = useUser();

    if (user && (user.dev || user.sponsor)) return null;

    if (isSponsorshipInviteAllowed) return (
        <Card
            aria-labelledby='sponsorshipTitle'
            aria-describedby='sponsorshipDesc'
        >
            <Card.BgImg />
            <Card.Close />
            <header className='flex flex-col gap-3'>
                <Card.Text.Title id='sponsorshipTitle'>
                    Torne-se um patrocinador
                </Card.Text.Title>
                <Card.Text.Desc id='sponsorshipDesc'>
                    Apoie o projeto e receba benefícios exclusivos vitalícios!
                </Card.Text.Desc>
            </header>
            <div className='flex items-center gap-1'>
                <Card.Claim
                    aria-label='Resgatar benefícios de patrocinador'
                    href='/sponsorship'
                />
                <Card.Agent
                    aria-label='Saiba mais sobre a Gent IA na ajuda'
                    href='/help'
                    onClick={scrollTo('gentia')}
                />
            </div>
        </Card>
    )

}