import { Card as CardRoot } from './card';
import { Icon } from './card.icon';
import { Title } from './card.text.title';
import { Desc } from './card.text.desc';
import { Link } from './card.link';

const Text = {
    Title,
    Desc,
}

export const Card = Object.assign(CardRoot, {
    Icon,
    Text,
    Link,
})