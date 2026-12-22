import { Card as CardRoot } from './card';
import { BgImg } from './card.bgimg';
import { Close } from './card.close';
import { Title } from './card.text.title';
import { Desc } from './card.text.desc';
import { Claim } from './card.link.claim';
import { Agent } from './card.link.agent';

const Text = {
    Title,
    Desc,
}

export const Card = Object.assign(CardRoot, {
    BgImg,
    Close,
    Text,
    Claim,
    Agent,
})