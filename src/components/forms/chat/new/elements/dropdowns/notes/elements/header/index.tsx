import { Desc, Line, Toggler } from './elements';

type Props = React.HTMLAttributes<HTMLElement> & {
    showHidden: boolean;
    setShowHidden: React.Dispatch<React.SetStateAction<boolean>>;
}

export const Header = ({ showHidden, setShowHidden, ...rest }: Props) => (
    <header
        {...rest}
        className='p-1 flex items-center gap-2'
    >
        <Desc />
        <Line />
        <Toggler
            showHidden={showHidden}
            onClick={() => setShowHidden(prev => !prev)}
        />
    </header>
)