import { ScrollToTopButton } from '@/features/scrollToTopButton';
import { classNames } from '@/shared/lib/classNames/classNames';
import { VStack } from '@/shared/ui/redesigned/Stack';

import cls from './ScrollToolbar.module.scss';

interface ScrollToolbarProps {
    className?: string;
}

export const ScrollToolbar = ({ className }: ScrollToolbarProps) => {
    return (
        <VStack justify="center" align="center" className={classNames(cls.scrollToolbar, {}, [className])} max>
            <ScrollToTopButton />
        </VStack>
    );
};
