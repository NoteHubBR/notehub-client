import { clsx } from "clsx";
import { Icon } from '@/components/icons';
import Link, { LinkProps } from "next/link";

export const Agent = (props: LinkProps) => (
    <Link
        {...props}
        className={clsx(
            'transform-gpu',
            'w-fit px-4 py-2 rounded-full ',
            'flex items-center gap-2',
            'bg-dark',
            'transition-all ease-linear',
            'hover:drop-shadow-primary',
            'focus-visible:drop-shadow-primary',
        )}
    >
        <span className='select-none overflow-clip rounded-full bg-light'>
            <Icon.Gentia
                size={22}
                beakColor='#666'
                className='text-dark'
            />
        </span>
        <span
            className='font-playwrite font-semibold text-sm text-light'
        >
            Gent IA
        </span>
    </Link>
)