import CircleIcon from '@/shared/assets/icons/circle-up.svg';
import { classNames } from '@/shared/lib/classNames/classNames';
import { Icon } from '@/shared/ui/redesigned/Icon';

interface scrollToTopButtonProps {
    className?: string;
}

export const ScrollToTopButton = ({ className }: scrollToTopButtonProps) => {
    const onClick = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    return (
        <Icon
            Svg={CircleIcon}
            className={classNames('', {}, [className])}
            width={32}
            height={32}
            onClick={onClick}
            clickable
        />
    );
};
