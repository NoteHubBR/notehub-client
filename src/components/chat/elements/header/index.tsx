import { Avatar, Button, Desc } from './elements';
import { clsx } from 'clsx';

type Props = React.HTMLAttributes<HTMLElement> & {
    expanded: boolean;
    setExpanded: React.Dispatch<React.SetStateAction<boolean>>;
}

export const Header = ({ expanded, setExpanded, ...rest }: Props) => (
    <header
        {...rest}
        className={clsx(
            'touch-none cursor-grab active:cursor-grabbing inmd:cursor-default',
            'relative',
            expanded ? 'px-4 py-4' : 'px-4 py-4 inmd:px-0 inmd:py-0',
            'flex items-center justify-between gap-4',
            'dark:bg-darker bg-lighter',
            'transition-colors duration-[333ms] ease-in-out',
        )}
    >
        <Avatar expanded={expanded} />
        <Desc expanded={expanded} />
        <Button
            onClick={() => setExpanded(prev => !prev)}
            expanded={expanded}
        />
    </header>
)