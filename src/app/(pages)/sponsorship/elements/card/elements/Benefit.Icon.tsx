import { clsx } from 'clsx';
import { Icon as Icons } from '@/components/icons';

export const Icon = ({ children, ...rest }: React.LiHTMLAttributes<HTMLLIElement>) => (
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
                <Icons.Gentia
                    size={22}
                    beakColor='#333'
                    className='text-dark bg-light'
                />
            </div>
        </div>
        <p className='font-meidum text-sm dark:text-light text-dark'>{children}</p>
    </li>
)