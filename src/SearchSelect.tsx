import {ReactNode, useCallback, useRef} from "react";
import AsyncSelect from "react-select/async";
import {noOptionsMessageForSelect, selectStylesForSelect, themeForSelect} from "./constants";

const MIN_CHARS = 3;
const DEBOUNCE_MS = 250;

interface Props<T> {
    search: (filter: string) => Promise<T[]>;
    render: (item: T) => ReactNode;
    placeholder: string;
    ariaLabel: string;
}

interface Option<T> {
    value: number;
    data: T;
}

/** A search box whose results are shown as list rows (matches, teams); one request per pause in typing. */
const SearchSelect = <T, >({search, render, placeholder, ariaLabel}: Props<T>) => {
    const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

    const loadOptions = useCallback((inputValue: string): Promise<Option<T>[]> => {
        clearTimeout(timer.current);
        if (inputValue.length < MIN_CHARS) return Promise.resolve([]);
        return new Promise(resolve => {
            timer.current = setTimeout(() => {
                search(inputValue)
                    .then(items => resolve(items.map((data, i) => ({value: i, data}))))
                    .catch(() => resolve([]));
            }, DEBOUNCE_MS);
        });
    }, [search]);

    return (
        <AsyncSelect<Option<T>>
            cacheOptions
            defaultOptions
            loadOptions={loadOptions}
            theme={themeForSelect}
            styles={selectStylesForSelect}
            placeholder={placeholder}
            aria-label={ariaLabel}
            noOptionsMessage={noOptionsMessageForSelect}
            formatOptionLabel={option => render(option.data)}
            isOptionDisabled={() => true}
        />
    );
};

export default SearchSelect;
