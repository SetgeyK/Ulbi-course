import { useCallback, useState } from 'react';
import { MobileView, BrowserView } from 'react-device-detect';

import { ToggleFeatures } from '@/shared/lib/features';
import { Button as ButtonDeprecated, ButtonsSize, ButtonTheme } from '@/shared/ui/deprecated/Button';
import { Card as CardDeprecated } from '@/shared/ui/deprecated/Card';
import { Input as InputDeprecated } from '@/shared/ui/deprecated/Input';
import { Text as TextDeprecated } from '@/shared/ui/deprecated/Text';
import { Button } from '@/shared/ui/redesigned/Button';
import { Card } from '@/shared/ui/redesigned/Card';
import { Drawer } from '@/shared/ui/redesigned/Drawer';
import { Input } from '@/shared/ui/redesigned/Input';
import { Modal } from '@/shared/ui/redesigned/Modal';
import { HStack, VStack } from '@/shared/ui/redesigned/Stack';
import { StarRating } from '@/shared/ui/redesigned/StarRating';
import { Text } from '@/shared/ui/redesigned/Text';

interface RatingCardProps {
    className?: string;
    title?: string;
    feedbackTitle?: string;
    hasFeedback?: boolean;
    onCancel?: (startCount: number) => void;
    onAccept?: (startCount: number, feedback?: string) => void;
    rate?: number;
}

export const RatingCard = (props: RatingCardProps) => {
    const { className, title, feedbackTitle, hasFeedback, onAccept, onCancel, rate = 0 } = props;

    const [isModalOpen, setIsOpenModal] = useState(false);
    const [starsCount, setStarsCount] = useState(rate);
    const [feedback, setFeedback] = useState<string>('');

    const onSelectStart = useCallback(
        (selectedStarsCount: number) => {
            setStarsCount(selectedStarsCount);
            if (hasFeedback) {
                setIsOpenModal(true);
            } else {
                onAccept?.(selectedStarsCount);
            }
        },
        [hasFeedback, onAccept],
    );

    const acceptHandler = useCallback(() => {
        setIsOpenModal(false);
        onAccept?.(starsCount, feedback);
    }, [onAccept, starsCount, feedback]);

    const cancelHandler = useCallback(() => {
        setIsOpenModal(false);
        onCancel?.(starsCount);
    }, [starsCount, onCancel]);

    const modalContent = (
        <ToggleFeatures
            feature={'isAppRedesigned'}
            off={
                <>
                    <TextDeprecated text={feedbackTitle} />
                    <InputDeprecated
                        placeholder="Ваш отзыв"
                        value={feedback}
                        onChange={setFeedback}
                        data-testid="RatingCard.Input"
                    />
                </>
            }
            on={
                <>
                    <Text text={feedbackTitle} />
                    <Input
                        placeholder="Ваш отзыв"
                        value={feedback}
                        onChange={setFeedback}
                        data-testid="RatingCard.Input"
                    />
                </>
            }
        />
    );

    const content = (
        <>
            <VStack align="center" gap="8">
                <ToggleFeatures
                    feature={'isAppRedesigned'}
                    off={<TextDeprecated title={starsCount ? 'Спасибо за оценку!' : title} />}
                    on={<Text title={starsCount ? 'Спасибо за оценку!' : title} />}
                />
                <StarRating selectedStars={rate} size={40} onSelect={onSelectStart} />
            </VStack>
            <BrowserView>
                <Modal isOpen={isModalOpen} lazy>
                    <VStack max gap="32">
                        {modalContent}
                        <ToggleFeatures
                            feature={'isAppRedesigned'}
                            off={
                                <HStack max gap="16" justify="end">
                                    <ButtonDeprecated
                                        theme={ButtonTheme.OUTLINE_RED}
                                        onClick={cancelHandler}
                                        data-testid="RatingCard.CloseBtn"
                                    >
                                        Закрыть
                                    </ButtonDeprecated>
                                    <ButtonDeprecated
                                        theme={ButtonTheme.OUTLINE_GREEN}
                                        onClick={acceptHandler}
                                        data-testid="RatingCard.SendBtn"
                                    >
                                        Отправить
                                    </ButtonDeprecated>
                                </HStack>
                            }
                            on={
                                <HStack max gap="16" justify="end">
                                    <Button variant="outline" onClick={cancelHandler} data-testid="RatingCard.CloseBtn">
                                        Закрыть
                                    </Button>
                                    <Button variant="outline" onClick={acceptHandler} data-testid="RatingCard.SendBtn">
                                        Отправить
                                    </Button>
                                </HStack>
                            }
                        />
                    </VStack>
                </Modal>
            </BrowserView>
            <MobileView>
                <Drawer isOpen={isModalOpen} onClose={cancelHandler} lazy>
                    <VStack gap="32">
                        {modalContent}
                        <ToggleFeatures
                            feature="isAppRedesigned"
                            off={
                                <ButtonDeprecated
                                    theme={ButtonTheme.OUTLINE_GREEN}
                                    onClick={acceptHandler}
                                    size={ButtonsSize.L}
                                    fullWidth
                                >
                                    Отправить
                                </ButtonDeprecated>
                            }
                            on={
                                <Button variant="outline" onClick={acceptHandler} size="l" fullWidth>
                                    Отправить
                                </Button>
                            }
                        />
                    </VStack>
                </Drawer>
            </MobileView>
        </>
    );

    return (
        <ToggleFeatures
            feature="isAppRedesigned"
            off={
                <CardDeprecated className={className} max data-testid="RatingCard">
                    {content}
                </CardDeprecated>
            }
            on={
                <Card padding="24" max border="partial_border" data-testid="RatingCard">
                    {content}
                </Card>
            }
        />
    );
};
