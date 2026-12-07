import { Link } from './Link';
import { Loading } from './Loading';
import { Message as MessageRoot } from './Message';

export const Message = Object.assign(MessageRoot, {
    Link,
    Loading,
})