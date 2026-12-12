import {forwardRef, useEffect, useRef} from "react";
import {badgePlaceholder} from "./constants";
import "./Match.css";
import type {Match as MatchType} from "./types";
import {
    convertToDateStr,
    convertToLocalDayLongStr,
    convertToLocalDayShortStr,
    convertToLocalHourStr
} from "./utils/utils";

interface Props {
    match: MatchType;
    showDate?: boolean;
    withYear?: boolean;
    showDateSeparator?: boolean;
    isLastOfDay?: boolean;
}

const Match = forwardRef<HTMLDivElement, Props>(({
    match, showDate = false, withYear = false, showDateSeparator = false, isLastOfDay = false,
}, ref) => {
    const homeNameRef = useRef<HTMLElement>(null);
    const awayNameRef = useRef<HTMLElement>(null);
    const resultRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const home = homeNameRef.current;
        const away = awayNameRef.current;
        const container = resultRef.current;
        if (!home || !away || !container) return;

        // Reset font size to measure natural width
        home.style.fontSize = "";
        away.style.fontSize = "";

        const available = container.clientWidth;
        const getRowWidth = (el: HTMLElement) => {
            const row = el.closest(".mobile-team-row") as HTMLElement | null;
            return row ? row.scrollWidth : 0;
        };

        const homeOverflow = getRowWidth(home) - available;
        const awayOverflow = getRowWidth(away) - available;
        const maxOverflow = Math.max(homeOverflow, awayOverflow);

        if (maxOverflow > 0) {
            const scale = Math.max(0.65, available / (available + maxOverflow));
            const size = `${scale}em`;
            home.style.fontSize = size;
            away.style.fontSize = size;
        }
    }, [match.home_team.name, match.away_team.name]);

    const matchBody = (
        <>
            {
                showDateSeparator &&
                <div className="date-separator">
                    <div className="mobile">
                        <h2 className="small-header mobile">{convertToLocalDayShortStr(match.datetime)}</h2>
                    </div>
                    <div className="desktop">
                        <h2 className="small-header">{convertToLocalDayLongStr(match.datetime)}</h2>
                    </div>
                </div>
            }
            <div className="mobile">
                <a className={`list-group-item list-group-item-action list-group-flex${showDateSeparator ? " match-first" : ""}${isLastOfDay ? " match-last" : ""}`} href={`/${match.slug}`}>
                    <div className="list-hour-mobile">
                        {showDate && <>
                            <span className="no-wrap">{convertToDateStr(match.datetime, withYear)}</span><br/>
                        </>}
                        <span className={`${showDate ? "small-text light-text" : ""}`}>
                            {convertToLocalHourStr(match.datetime)}
                        </span>
                    </div>
                    <div className="list-match-result" ref={resultRef}>
                        <div className="mobile-team-row">
                            <img
                                src={match.home_team.logo_file ?? badgePlaceholder}
                                alt={match.home_team.name}
                                className="img-fluid detail-img-thumb"
                                width="30"
                                height="30"
                            />
                            <span className="list-score">{match.home_team_score ?? "-"}</span>
                            <b ref={homeNameRef} className="mobile-team-name">{match.home_team.name}</b>
                        </div>
                        <div className="mobile-team-row">
                            <img
                                src={match.away_team.logo_file ?? badgePlaceholder}
                                alt={match.away_team.name}
                                className="img-fluid detail-img-thumb"
                                width="30"
                                height="30"
                            />
                            <span className="list-score">{match.away_team_score ?? "-"}</span>
                            <b ref={awayNameRef} className="mobile-team-name">{match.away_team.name}</b>
                        </div>
                    </div>
                </a>
            </div>
            <div className="desktop">
                <a className={`list-group-item list-group-item-action list-match-row${showDateSeparator ? " match-first" : ""}${isLastOfDay ? " match-last" : ""}`} href={`/${match.slug}`}>
                    <div className={`list-hour-desktop ${showDate ? "show-date" : ""}`}>
                        {showDate && <>
                            <span className="no-wrap">{convertToDateStr(match.datetime, withYear)}</span><br/>
                        </>}
                        <span className={`${showDate ? "small-text light-text" : ""}`}>
                            {convertToLocalHourStr(match.datetime)}
                        </span>
                    </div>
                    <div className="list-match-home">
                        <b>{match.home_team.name}</b>
                        <img
                            src={match.home_team.logo_file ?? badgePlaceholder}
                            alt={match.home_team.name}
                            className="img-fluid list-img-thumb"
                            width="30"
                            height="30"
                        />
                    </div>
                    <div className="list-match-score">
                        <span className="list-score-desktop">{match.home_team_score ?? "-"}</span>
                        :
                        <span className="list-score-desktop">{match.away_team_score ?? "-"}</span>
                    </div>
                    <div className="list-match-away">
                        <img
                            src={match.away_team.logo_file ?? badgePlaceholder}
                            alt={match.away_team.name}
                            className="img-fluid list-img-thumb"
                            width="30"
                            height="30"
                        />
                        <b>{match.away_team.name}</b>
                    </div>
                </a>
            </div>
        </>
    );

    return <div className="infinite-item" ref={ref}>{matchBody}</div>;
});

export default Match;