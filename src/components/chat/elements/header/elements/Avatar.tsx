import { Status } from './Status';
import Image from 'next/image';

type Props = React.HTMLAttributes<HTMLElement> & {
    expanded: boolean;
}

export const Avatar = ({ expanded, ...rest }: Props) => (
    <figure
        {...rest}
        className='select-none relative flex-none'
    >
        <Image
            alt='Gent IA'
            width={40}
            height={40}
            src='/imgs/gentia.webp'
            className='rounded-full'
        />
        <Status
            expanded={expanded}
        />
    </figure>
)