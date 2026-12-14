import { forwardRef } from 'react';
import { Link } from './List.Item.Link';
import { Loading } from './List.Item.Loading';
import { Message } from './List.Item.Message';

const ItemRoot = forwardRef<HTMLLIElement, React.LiHTMLAttributes<HTMLLIElement>>(
    (props, ref) => <li ref={ref} {...props} />
)

export const Item = Object.assign(ItemRoot, {
    Link,
    Loading,
    Message,
})