import { clsx } from 'clsx';
import NextImage from 'next/image';

export const Image = ({ children, ...rest }: React.LiHTMLAttributes<HTMLLIElement>) => (
    <li
        {...rest}
        className='w-fit flex items-center gap-2'
    >
        <div
            aria-hidden='true'
            className={clsx(
                'p-[2px] rounded-full',
                'bg-gradient-to-r',
                'dark:from-secondary dark:to-inverted',
                'from-primary to-inverted',
            )}
        >
            <div className='select-none overflow-clip rounded-full'>
                <NextImage
                    alt=''
                    src='/imgs/gentia.webp'
                    width={22}
                    height={22}
                />
            </div>
        </div>
        <p className='font-meidum text-sm dark:text-light text-dark'>{children}</p>
    </li>
)