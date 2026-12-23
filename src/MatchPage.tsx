import {useEffect, useMemo, useRef, useState} from "react";
import {useLocation, useParams} from "react-router-dom";
import {PuffLoader} from "react-spinners";
import CompetitionMark from "./CompetitionMark";
import {badgePlaceholder, overrideSpinner} from "./constants";
import ErrorMessage from "./ErrorMessage";
import "./Match.css";
import NotFound from "./NotFound";
import {getMatchDetail} from "./services/goalsZone.service";
import {TelegramPromoLink} from "./TelegramPromo";
import type {Match} from "./types";
import {sortByMinute} from "./utils/goals";
import {convertToDateTimeStr, safeUrl} from "./utils/utils";
import Video from "./Video";

const MatchPage = () => {
    const [match, setMatch] = useState<Match | null>(null);
    const [matchLoaded, setMatchLoaded] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [openAllClickCount, setOpenAllClickCount] = useState(0); // 0 = not clicked, 1 = opened once, 2 = warning shown
    const mobileHeaderRef = useRef<HTMLHeadingElement>(null);

    useEffect(() => {
        const h3 = mobileHeaderRef.current;
        if (!matchLoaded || !h3) return;

        const fit = () => {
            const names = h3.querySelectorAll<HTMLElement>(".match-header-team-name");
            if (names.length === 0) return;

            // Reset to measure natural size
            names.forEach(n => n.style.fontSize = "");
            h3.style.overflow = "visible";
            const defaultSize = parseFloat(getComputedStyle(names[0]).fontSize);
            const containerWidth = h3.clientWidth;
            if (containerWidth === 0) { h3.style.overflow = ""; return; }

            const overflows = () => h3.scrollWidth > containerWidth;
            if (!overflows()) { h3.style.overflow = ""; return; }

            // Binary search for the largest name font size that fits
            let lo = defaultSize * 0.45;
            let hi = defaultSize;
            while (hi - lo > 0.5) {
                const mid = (lo + hi) / 2;
                names.forEach(n => n.style.fontSize = mid + "px");
                if (overflows()) {
                    hi = mid;
                } else {
                    lo = mid;
                }
            }
            names.forEach(n => n.style.fontSize = lo + "px");
            h3.style.overflow = "";
        };

        fit();
        const ro = new ResizeObserver(fit);
        ro.observe(h3);
        return () => ro.disconnect();
    }, [matchLoaded]);

    const videos = useMemo(() => sortByMinute(match?.videos ?? []), [match]);

    // Collect first mirror URLs (dedupe to avoid duplicate tabs)
    const getFirstMirrorUrls = (): string[] => {
        const setUrls = new Set<string>();
        videos.forEach(v => {
            const url = safeUrl(v.mirrors?.[0]?.url);
            if (url) setUrls.add(url);
        });
        return Array.from(setUrls);
    };

    const openAllFirstMirrors = () => {
        const urls = getFirstMirrorUrls();
        if (urls.length === 0) return;
        if (openAllClickCount === 0 && urls.length > 6) {
            const proceed = window.confirm(`Open ${urls.length} unique video tabs?`);
            if (!proceed) return;
        }
        urls.forEach(url => window.open(url, "_blank", "noopener,noreferrer"));
        if (openAllClickCount === 0) {
            setOpenAllClickCount(1);
        } else if (openAllClickCount === 1) {
            setOpenAllClickCount(2); // second click triggers warning display
        }
        // Further clicks (>=2) keep warning; still open tabs each time
    };

    const slug = useParams().slug ?? "";
    const permalinkParam = new URLSearchParams(useLocation().search).get("v");

    // The video a shared ?v=<permalink> link points to: highlighted and scrolled to.
    const activeIndex = videos.findIndex(v => v.simple_permalink === permalinkParam);

    useEffect(() => {
        const controller = new AbortController();
        setMatchLoaded(false);
        setError(null);
        getMatchDetail(slug, controller.signal)
            .then(data => {
                if (data.videos === null) data.videos = [];
                if (data.slug) document.title = `goals.zone • ${data.home_team.name} - ${data.away_team.name} `;
                setMatch(data);
                setMatchLoaded(true);
            })
            .catch(e => {
                if (controller.signal.aborted) return;
                setError(e instanceof Error ? e.message : String(e));
            });
        return () => controller.abort();
    }, [slug]);

    useEffect(() => {
        if (!matchLoaded || activeIndex < 0) return;
        const timer = setTimeout(() => {
            const element = document.getElementById(`video${activeIndex}`);
            if (element) {
                window.scrollTo({top: element.getBoundingClientRect().y - 100, left: 0, behavior: "smooth"});
            }
        }, 500);
        return () => clearTimeout(timer);
    }, [matchLoaded, activeIndex]);

    // An unknown slug comes back as an empty match (see emptyIfNotFound).
    if (matchLoaded && match && !match.slug) return <NotFound what="match"/>;

    const header = (match: Match) => (
        <>
            {match.competition && (
                <p className="match-competition">
                    <CompetitionMark competition={match.competition}/>
                    {match.competition.name}
                </p>
            )}
            <div className="mobile">
                <h3 className="small-header mobile" ref={mobileHeaderRef}>
                    <a className="team-link" href={`/teams/${match.home_team.slug}`}>
                        <img src={match.home_team.logo_file ?? badgePlaceholder}
                             alt={match.home_team.name}
                             className="img-fluid detail-img-thumb" width="30" height="30"/>
                        &nbsp;
                        <span className="detail-score">{match.home_team_score ?? "-"}</span> <span className="match-header-team-name">{match.home_team.name}</span>
                    </a>
                    <br className="br-spacing"/>
                    <a className="team-link" href={`/teams/${match.away_team.slug}`}>
                        <img src={match.away_team.logo_file ?? badgePlaceholder}
                             alt={match.away_team.name}
                             className="img-fluid detail-img-thumb" width="30" height="30"/>
                        &nbsp;
                        <span className="detail-score">{match.away_team_score ?? "-"}</span> <span className="match-header-team-name">{match.away_team.name}</span>
                    </a>
                    <br/>
                </h3>
                <p className="mobile-spacing">&nbsp;{convertToDateTimeStr(match.datetime)}</p>
            </div>
            <div className="desktop">
                <h3 className="small-header">
                    <span className="no-wrap">
                        <a className="team-link" href={`/teams/${match.home_team.slug}`}>
                            <img src={match.home_team.logo_file ?? badgePlaceholder}
                                 alt={match.home_team.name}
                                 className="img-fluid detail-img-thumb" width="30" height="30"/>
                            &nbsp;
                            <span><b>{match.home_team.name} </b></span>
                        </a>
                        <span className="detail-score-desktop">{match.home_team_score ?? "-"}</span>:<span
                        className="detail-score-desktop">{match.away_team_score ?? "-"}</span>
                        <a className="team-link" href={`/teams/${match.away_team.slug}`}>
                            <span><b> {match.away_team.name}</b></span>
                            &nbsp;
                            <img src={match.away_team.logo_file ?? badgePlaceholder}
                                 alt={match.away_team.name}
                                 className="img-fluid detail-img-thumb" width="30" height="30"/>
                        </a>
                    </span>
                    <p className="desktop-spacing">&nbsp;{convertToDateTimeStr(match.datetime)}</p>
                </h3>
            </div>
        </>
    );

    const noVideos = (
        <p>No videos found for this match.</p>
    );

    return <>
        <div className="container-fluid">
            <div className="col-12 col-md-9 col-xl-8 py-md-3 mx-auto bd-content bottom-margin top-padding">
                <div className="container">
                    {matchLoaded ? (
                        <>
                            {match && header(match)}
                            <div className="list-top-spacing"/>
                            {match && videos.length > 0 ? (
                                <>
                                    <div className="mb-2">
                                        <button
                                            type="button"
                                            className="open-all-btn"
                                            onClick={openAllFirstMirrors}
                                        >
                                            Open all videos in tabs
                                        </button>
                                        {openAllClickCount >= 2 && (
                                            <div className="open-all-warning">If videos did not open, your browser's pop-up blocker likely prevented them. Enable pop-ups for this site and try refreshing.</div>
                                        )}
                                    </div>
                                    <div className="video-list fade-in">
                                        {videos.map((v, i) => (
                                            <Video key={v.simple_permalink || i} video={v} match={match} index={i}
                                                   active={i === activeIndex}/>
                                        ))}
                                    </div>
                                    <TelegramPromoLink/>
                                </>
                            ) : (
                                noVideos
                            )}
                        </>
                    ) : (
                        error !== null ? <ErrorMessage message={error} onRetry={() => window.location.reload()}/> : <PuffLoader cssOverride={overrideSpinner} color="#00bc8c" />
                    )}
                </div>
            </div>
        </div>
    </>;

};

export default MatchPage;
