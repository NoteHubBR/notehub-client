import { clsx } from 'clsx';

type Props = React.HTMLAttributes<HTMLUListElement>;

export const List = (props: Props) => (
    <ul
        {...props}
        className={clsx(
            'overflow-y-auto overscroll-contain scrollbar-desktop',
            'min-h-0 p-3',
            'flex flex-col gap-3',
        )}
    />
)