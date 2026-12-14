type Props = React.HTMLAttributes<HTMLUListElement>;

export const List = (props: Props) => (
    <ul
        {...props}
        className='overflow-y-auto overscroll-contain scrollbar-desktop inmd:scrollbar-mobile'
    />
)