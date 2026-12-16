import { clsx } from 'clsx';
import { motion } from 'motion/react';

type Props = React.ComponentProps<typeof motion.div> & {
    expanded: boolean;
}

export const Widget = ({ expanded, ...rest }: Props) => (
    <motion.div
        {...rest}
        className={clsx(
            'absolute right-0 bottom-0 pointer-events-auto',
            'overflow-hidden',
            expanded
                ? [
                    'w-[333px] h-[555px] rounded-xl',
                    'inmd:rounded-none',
                    'inmd:w-full inmd:h-full',
                ]
                : [
                    'w-[190px] h-[72px] rounded-xl',
                    'inmd:w-[40px] inmd:h-[40px] inmd:rounded-full',
                ],
            'flex flex-col',
            'border dark:border-light/10 border-dark/10',
            'dark:bg-darker bg-lighter',
            'transition-[width,height,border-radius,background-color] duration-[333ms] ease-in-out',
            'inmd:transition-none inmd:duration-0',
        )}
    />
)