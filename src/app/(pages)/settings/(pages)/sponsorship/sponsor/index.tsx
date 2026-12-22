import { Card } from './card';
import { IconGiftFilled } from '@tabler/icons-react';
import { scrollTo } from '@/core';

export const SponsorCard = () => (
    <Card
        aria-labelledby='sponsorcardTitle'
        aria-describedby='sponsorcardDesc'
    >
        <div className="flex items-start gap-4">
            <Card.Icon icon={IconGiftFilled} />
            <div className="flex flex-col gap-2">
                <Card.Text.Title id='sponsorcardTitle'>
                    Você é um patrocinador!
                </Card.Text.Title>
                <Card.Text.Desc id='sponsorcardDesc'>
                    Agradecemos imensamente seu apoio.<br />
                    Como patrocinador, você tem acesso a benefícios exclusivos vitalícios.
                </Card.Text.Desc>
                <Card.Link
                    href='/help'
                    onClick={scrollTo('sponsors')}
                />
            </div>
        </div>
    </Card>
)