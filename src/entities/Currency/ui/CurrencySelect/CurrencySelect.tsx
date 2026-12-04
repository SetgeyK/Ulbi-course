import { memo, useCallback } from 'react';

import { ToggleFeatures } from '@/shared/lib/features';
import { Listbox as ListboxDeprecated } from '@/shared/ui/deprecated/Popups';
import { Listbox } from '@/shared/ui/redesigned/Popups';

import { Currency } from '../../model/types/currency';

interface CurrencySelectProps {
    className?: string;
    value?: Currency;
    onChange?: (value: Currency) => void;
    readonly?: boolean;
}

const options = [
    { value: Currency.RUB, content: Currency.RUB },
    { value: Currency.EUR, content: Currency.EUR },
    { value: Currency.USD, content: Currency.USD },
];

export const CurrencySelect = memo(({ className, value, onChange, readonly }: CurrencySelectProps) => {
    const onChangeHandler = useCallback(
        (value: string) => {
            onChange?.(value as Currency);
        },
        [onChange],
    );

    const props = {
        items: options,
        value,
        className,
        defaultValue: 'Укажите валюту',
        onChange: onChangeHandler,
        label: 'Укажите валюту',
        readonly,
        direction: 'top-right' as const,
    };

    return (
        <ToggleFeatures
            feature={'isAppRedesigned'}
            off={<ListboxDeprecated {...props} />}
            on={<Listbox {...props} />}
        />
    );
});

CurrencySelect.displayName = 'CurrencySelect';
