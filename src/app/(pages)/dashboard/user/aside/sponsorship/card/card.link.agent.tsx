import { clsx } from "clsx";
import Image from 'next/image';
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
        <span className='select-none overflow-clip rounded-full'>
            <Image
                alt=''
                width={22}
                height={22}
                src='/imgs/gentia.webp'
            />
        </span>
        <span
            className='font-playwrite font-medium text-sm text-light'
        >
            Gent IA
        </span>
    </Link>
)