import { Card as CardRoot } from './card';
import { BgImage } from './card.bgimage';
import { Image } from './card.image';
import { Title } from './card.text.title';
import { Desc } from './card.text.desc';
import { Agent } from './card.link.agent';
import { Claim } from './card.link.claim';

const Text = {
    Title,
    Desc,
}

const Link = {
    Agent,
    Claim,
}

export const Card = Object.assign(CardRoot, {
    BgImage,
    Image,
    Text,
    Link,
})