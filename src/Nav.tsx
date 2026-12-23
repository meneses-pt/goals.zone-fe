import {useState} from "react";
import {useLocation} from "react-router-dom";
import InfoModal from "./InfoModal";
import {useMatchesView} from "./MatchesViewContext";
import {useTheme} from "./ThemeContext";
import {telegramChannelUrl} from "./constants";
import "./Nav.css";

const Nav = () => {
    const [infoModalIsOpen, setInfoModalIsOpen] = useState(false);
    const {theme, toggleTheme} = useTheme();
    const {view, toggleView} = useMatchesView();
    // Only the home page has two ways of listing matches.
    const isHome = useLocation().pathname === "/";
    const viewLabel = view === "competition" ? "Show matches by time" : "Group matches by competition";

    function openInfoModalFromParent() {
        setInfoModalIsOpen(true);
    }

    function handleCloseInfoModal() {
        setInfoModalIsOpen(false);
    }

    return <>
        <nav className="navbar navbar-dark bg-dark">
            <a className="navbar-brand" href={"/"}>
                <img src="/images/original_icon_w200.png" width="40" height="28"
                     className="d-inline-block align-top"
                     alt=""/><span className="brand-name">goals.zone</span>
            </a>
            <div className="d-flex align-items-center gap-2">
                {telegramChannelUrl && (
                    <a className="btn small-btn nav-icon telegram-btn" href={telegramChannelUrl}
                       target="_blank" rel="noopener noreferrer"
                       title="Follow on Telegram" aria-label="Follow goals.zone on Telegram">
                        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24"
                             fill="currentColor" aria-hidden="true">
                            <path d="M21.4 3.1 2.9 10.2c-1.3.5-1.2 1.2-.2 1.5l4.7 1.5 1.8 5.6c.2.6.1.9.8.9.5 0 .7-.2 1-.5l2.3-2.2 4.8 3.5c.9.5 1.5.2 1.7-.8l3.1-14.7c.3-1.3-.5-1.9-1.5-1.4ZM8.6 13.1l9.7-6.1c.5-.3.9-.1.5.2l-8.3 7.5-.3 3.4-1.6-5Z"/>
                        </svg>
                    </a>
                )}
                <a id="teamsButton" className="btn small-btn nav-icon"
                   title="Teams" href="/teams">
                    <img src="/images/shield.svg" alt="teams" height="15"/>
                </a>
                <button id="moreButton" className="btn small-btn nav-icon" title="Info"
                        onClick={openInfoModalFromParent}>
                    <img src="/images/circle-info.svg" alt="info" height="15"/>
                </button>
                {isHome && (
                    <button className="btn small-btn theme-toggle" onClick={toggleView}
                            aria-label={viewLabel} title={viewLabel}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none"
                             stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                             aria-hidden="true">
                            {view === "competition" ? <>
                                <circle cx="12" cy="12" r="10"/>
                                <polyline points="12 6 12 12 16 14"/>
                            </> : <>
                                <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4z"/>
                                <path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>
                            </>}
                        </svg>
                    </button>
                )}
                <button
                    className="btn small-btn theme-toggle"
                    onClick={toggleTheme}
                    aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
                    title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
                >
                    {theme === "dark" ? (
                        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none"
                             stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="5"/>
                            <line x1="12" y1="1" x2="12" y2="3"/>
                            <line x1="12" y1="21" x2="12" y2="23"/>
                            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
                            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
                            <line x1="1" y1="12" x2="3" y2="12"/>
                            <line x1="21" y1="12" x2="23" y2="12"/>
                            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
                            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
                        </svg>
                    ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none"
                             stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
                        </svg>
                    )}
                </button>
            </div>
        </nav>
        <InfoModal isModalOpened={infoModalIsOpen} onCloseModal={handleCloseInfoModal}/>
    </>;
};

export default Nav;
