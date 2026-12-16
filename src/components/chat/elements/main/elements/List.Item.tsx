import { forwardRef } from 'react';
import { Link } from './List.Item.Link';
import { Loading } from './List.Item.Loading';
import { Message } from './List.Item.Message';
import { Suggestion } from './List.Item.Suggestion';

const ItemRoot = forwardRef<HTMLLIElement, React.LiHTMLAttributes<HTMLLIElement>>(
    (props, ref) => <li ref={ref} {...props} />
)

export const Item = Object.assign(ItemRoot, {
    Link,
    Loading,
    Message,
    Suggestion,
})