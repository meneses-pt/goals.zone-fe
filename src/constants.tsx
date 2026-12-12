import {CSSProperties} from "react";
import type {StylesConfig, Theme} from "react-select";

const badgePlaceholder = "/images/badge_placeholder.png";

// Set in .env.production; the nav bar hides the Telegram button while it is empty.
const telegramChannelUrl: string = (import.meta.env.VITE_TELEGRAM_CHANNEL_URL ?? "").trim();

// Temporary promotion of the channel (banner + match page link), shown through this day, inclusive.
const telegramPromoUntil: string = (import.meta.env.VITE_TELEGRAM_PROMO_UNTIL ?? "").trim();

const telegramPromoActive = (): boolean => {
    if (!telegramChannelUrl || !/^\d{4}-\d{2}-\d{2}$/.test(telegramPromoUntil)) return false;
    return new Date() <= new Date(`${telegramPromoUntil}T23:59:59`);
};

// The select follows the theme through CSS variables, so it needs no re-mount when the theme changes.
const cssVar = (name: string, fallback: string): string => `var(${name}, ${fallback})`;

const selectStylesForSelect: StylesConfig<any, false> = {
    menu: (base) => ({
        ...base,
        zIndex: 100,
        backgroundColor: cssVar("--gz-bg-elevated", "#222530"),
        border: `2px solid ${cssVar("--gz-accent", "#00bc8c")}`,
        boxShadow: `0 12px 40px rgba(0, 0, 0, 0.5), 0 0 0 1px ${cssVar("--gz-accent-subtle", "rgba(0, 188, 140, 0.15)")}`,
        borderRadius: cssVar("--gz-radius-md", "0.75rem"),
        marginTop: "8px",
        marginBottom: "8px",
    }),
    menuList: (base) => ({
        ...base,
        padding: "6px",
    }),
    option: (base) => ({
        ...base,
        backgroundColor: "transparent",
        borderRadius: cssVar("--gz-radius-sm", "0.5rem"),
    }),
    control: (base) => ({
        ...base,
        backgroundColor: cssVar("--gz-bg-surface", "#1a1d26"),
        borderColor: cssVar("--gz-border", "#2a2d3a"),
    }),
};

const themeForSelect = (theme: Theme): Theme => ({
    ...theme,
    colors: {
        ...theme.colors,
        neutral0: cssVar("--gz-bg-surface", "#1a1d26"),
        neutral5: cssVar("--gz-bg-elevated", "#222530"),
        neutral10: cssVar("--gz-bg-surface-hover", "#242833"),
        neutral20: cssVar("--gz-border", "#2a2d3a"),
        neutral30: cssVar("--gz-border-light", "#353849"),
        neutral40: cssVar("--gz-text-muted", "#6b6f82"),
        neutral50: cssVar("--gz-text-secondary", "#8b8fa3"),
        neutral60: cssVar("--gz-text-secondary", "#8b8fa3"),
        neutral70: cssVar("--gz-text-secondary", "#8b8fa3"),
        neutral80: cssVar("--gz-text-primary", "#e8e8ed"),
        neutral90: cssVar("--gz-text-primary", "#e8e8ed"),
        primary: cssVar("--gz-text-primary", "#e8e8ed"),
        primary75: cssVar("--gz-text-secondary", "#8b8fa3"),
        primary50: cssVar("--gz-text-muted", "#6b6f82"),
        primary25: cssVar("--gz-bg-surface", "#1a1d26"),
        danger: cssVar("--gz-accent", "#00bc8c"),
        dangerLight: cssVar("--gz-accent-hover", "#00d9a0"),
    }
});

const overrideSpinner: CSSProperties = {
    display: "block",
    margin: "40px auto",
};

const noOptionsMessageForSelect = (input: {inputValue: string}) => {
    if (input.inputValue.length === 0) {
        return "Type to search";
    } else if (input.inputValue.length < 3) {
        return "Search input must be at least 3 characters";
    } else {
        return "No results";
    }
};

export {badgePlaceholder, telegramChannelUrl, telegramPromoActive, selectStylesForSelect, themeForSelect, noOptionsMessageForSelect, overrideSpinner};
