import { Card } from './card';
import { scrollTo } from '@/core';

export const NonsponsorCard = () => (
    <Card
        aria-labelledby='sponsorshipTitle'
        aria-describedby='sponsorshipDesc'
    >
        <Card.BgImage />
        <div className='flex items-center justify-between gap-6'>
            <div className='flex-none w-1/3 flex items-center justify-center'>
                <Card.Image />
            </div>
            <div className='w-2/3 min-h-0 flex flex-col justify-between gap-3'>
                <Card.Text.Title id='sponsorshipTitle'>
                    Torne-se um patrocinador
                </Card.Text.Title>
                <Card.Text.Desc id='sponsorshipDesc'>
                    Apoiando o projeto você libera a conversa com nossa agente e obtém outros benefícios exclusivos!
                </Card.Text.Desc>
            </div>
        </div>
        <div
            role='group'
            className='flex insm:flex-col items-center gap-2'
        >
            <Card.Link.Agent
                aria-label='Saiba mais sobre a Gent IA na ajuda'
                href='/help'
                onClick={scrollTo('gentia')}
            />
            <Card.Link.Claim
                aria-label='Resgatar benefícios de patrocinador'
                href='/sponsorship'
            />
        </div>
    </Card>
)