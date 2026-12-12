import {useState} from "react";
import {telegramChannelUrl, telegramPromoActive} from "./constants";
import "./TelegramPromo.css";

const DISMISSED_KEY = "gz-telegram-promo-dismissed";

const wasDismissed = (): boolean => {
    try {
        return localStorage.getItem(DISMISSED_KEY) === "1";
    } catch {
        return false;
    }
};

const rememberDismissed = () => {
    try {
        localStorage.setItem(DISMISSED_KEY, "1");
    } catch {
        // Private mode or storage disabled: the banner just comes back on the next visit.
    }
};

// Banner under the nav bar promoting the Telegram channel until VITE_TELEGRAM_PROMO_UNTIL.
// Closing it, or joining, hides it for good on this browser.
export const TelegramPromoBanner = () => {
    const [visible, setVisible] = useState(() => telegramPromoActive() && !wasDismissed());
    if (!visible) return null;

    const hide = () => {
        rememberDismissed();
        setVisible(false);
    };

    return <div className="telegram-promo" role="region" aria-label="goals.zone on Telegram">
        <span className="telegram-promo-text">⚽ Get every goal on Telegram, the moment it's posted</span>
        <a className="telegram-promo-join" href={telegramChannelUrl} target="_blank" rel="noopener noreferrer"
           onClick={hide}>Join</a>
        <button type="button" className="telegram-promo-close" aria-label="Close" onClick={hide}>✕</button>
    </div>;
};

// Low-key link under a match's videos, during the same promo period.
export const TelegramPromoLink = () => {
    if (!telegramPromoActive()) return null;
    return <p className="telegram-promo-link">
        <a href={telegramChannelUrl} target="_blank" rel="noopener noreferrer">
            Get goals like these on Telegram →
        </a>
    </p>;
};
