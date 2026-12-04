import { memo, useCallback } from 'react';

import { ToggleFeatures } from '@/shared/lib/features';
import { Listbox as ListboxDeprecated } from '@/shared/ui/deprecated/Popups';
import { Listbox } from '@/shared/ui/redesigned/Popups';

import { Country } from '../../model/types/country';

interface CountrySelectProps {
    className?: string;
    value?: Country;
    onChange?: (value: Country) => void;
    readonly?: boolean;
}

const options = [
    { value: Country.Armenia, content: Country.Armenia },
    { value: Country.Belarus, content: Country.Belarus },
    { value: Country.Kazakhstan, content: Country.Kazakhstan },
    { value: Country.Russia, content: Country.Russia },
    { value: Country.Ukraine, content: Country.Ukraine },
];

export const CountrySelect = memo(({ className, value, onChange, readonly }: CountrySelectProps) => {
    const onChangeHandler = useCallback(
        (value: string) => {
            onChange?.(value as Country);
        },
        [onChange],
    );

    const props = {
        items: options,
        value,
        className,
        defaultValue: 'Укажите страну',
        onChange: onChangeHandler,
        readonly,
        label: 'Укажите страну',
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

CountrySelect.displayName = 'CountrySelect';
