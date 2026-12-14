import { Composite, CompositeProvider } from '@ariakit/react';

type Props = React.HTMLAttributes<HTMLUListElement>;

export const List = (props: Props) => (
    <CompositeProvider orientation='vertical'>
        <Composite
            render={<ul {...props} />}
            className='overflow-y-auto overscroll-contain scrollbar-desktop inmd:scrollbar-mobile'
        />
    </CompositeProvider>
)