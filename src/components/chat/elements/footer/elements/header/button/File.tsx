import clsx from 'clsx';

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
    icon: React.ElementType;
    file: boolean;
    fileName: string;
}

export const File = ({ icon: Icon, file, fileName, ...rest }: Props) => {

    return (
        <button
            className={clsx(
                'group',
                'w-fit p-1.5 rounded-xl',
                'border',
                'flex items-center gap-1',
                'font-medium text-xs',
                'transition-all duration-[333ms] ease-in-out',
                file
                    ? [
                        'border-solid',
                        'dark:border-secondary border-primary',
                        'dark:text-secondary text-primary',
                        'dark:bg-dark bg-light',
                        'dark:hover:border-light/20 hover:border-dark/20',
                        'dark:hover:text-semilight/75 hover:text-semidark/75',
                    ]
                    : [
                        'border-dashed',
                        'dark:border-light/20 border-dark/20',
                        'dark:text-semilight/75 text-semidark/75',
                        'dark:bg-transparent bg-transparent',
                        'dark:hover:border-secondary/20 hover:border-primary/20',
                        'dark:hover:text-secondary/75 hover:text-primary/75',

                    ],
                '',
            )}
            {...rest}
        >
            <span>
                <Icon size={18} />
            </span>
            <span>
                {fileName}
            </span>
        </button>
    )

}