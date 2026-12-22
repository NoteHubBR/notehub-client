import { Icon } from '@/components/icons';
import { Status } from './Status';

type Props = React.HTMLAttributes<HTMLDivElement> & {
    expanded: boolean;
}

export const Avatar = ({ expanded, ...rest }: Props) => (
    <div
        {...rest}
        aria-hidden='true'
        className='select-none relative flex-none'
    >
        <Icon.Gentia
            size={40}
            beakColor='#666'
            className='rounded-full text-darker bg-semilight'
        />
        <Status
            expanded={expanded}
        />
    </div>
)