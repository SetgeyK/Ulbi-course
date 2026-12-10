import { memo } from 'react';

import { classNames } from '@/shared/lib/classNames/classNames';
import { ToggleFeatures } from '@/shared/lib/features';
import { Text as TextDeprecated, TextAlign } from '@/shared/ui/deprecated/Text';
import { Text } from '@/shared/ui/redesigned/Text';

import cls from './ArticleImageBlockComponent.module.scss';
import { ArticleImageBlock } from '../../modal/types/article';

interface ArticleImageBlockComponentProps {
    className?: string;
    block: ArticleImageBlock;
}

export const ArticleImageBlockComponent = memo(({ className, block }: ArticleImageBlockComponentProps) => {
    return (
        <div className={classNames(cls.articleImageBlockComponent, {}, [className])}>
            <img src={block.src || undefined} className={cls.img} alt={block.title} />
            {block.title && (
                <ToggleFeatures
                    feature={'isAppRedesigned'}
                    off={<TextDeprecated text={block.title} align={TextAlign.CENTER} />}
                    on={<Text text={block.title} align={'center'} />}
                />
            )}
        </div>
    );
});

ArticleImageBlockComponent.displayName = 'ArticleImageBlockComponent';
