import {useState} from "react";
import type {MouseEvent} from "react";
import {badgePlaceholder} from "./constants";
import type {Match, Video as VideoType} from "./types";
import {fullGoal} from "./utils/goals";
import {safeUrl} from "./utils/utils";
import "./Video.css";

interface Props {
    video: VideoType;
    match: Match;
    index: number;
    active: boolean; // the video a shared link points to
}

const Video = ({video, match, index, active}: Props) => {
    const links = (video.mirrors ?? []).flatMap(m => {
        const url = safeUrl(m.url);
        return url ? [{url, title: m.title ?? "Mirror"}] : [];
    });
    const [showLinks, setShowLinks] = useState(active);
    const goal = fullGoal(video, match);
    const team = goal?.side === "away" ? match.away_team : match.home_team;

    const openFirst = () => {
        if (links[0]) window.open(links[0].url, "_blank", "noopener,noreferrer");
    };
    const stop = (e: MouseEvent) => e.stopPropagation();

    return (
        <div id={`video${index}`} className={`video${active ? " video-active" : ""}`}
             data-permalink={video.simple_permalink}>
            <div className={`video-row${goal ? " video-goal" : ""}`} onClick={openFirst}>
                <button type="button" className="video-play" aria-label={`Play ${video.title}`}
                        title={video.title}>▶</button>
                <span className="video-minute">{video.minute ? `${video.minute}'` : ""}</span>
                {goal ? <>
                    <img src={team.logo_file ?? badgePlaceholder} alt="" className="video-crest"/>
                    <span className="video-who">
                        <b>{goal.scorer}</b>
                        <span>{team.name}{goal.note && ` · ${goal.note}`}</span>
                    </span>
                </> : (
                    <span className="video-title">{video.title}</span>
                )}
                <span className="video-end">
                    {goal && (
                        <span className="video-score">
                            <span className={goal.side === "home" ? "scored" : ""}>{goal.homeScore}</span>
                            -
                            <span className={goal.side === "away" ? "scored" : ""}>{goal.awayScore}</span>
                        </span>
                    )}
                    <a href={safeUrl(video.reddit_link) ?? undefined} className="video-reddit" onClick={stop}>
                        <img alt="reddit" src="/images/reddit_logo.png"/>
                    </a>
                </span>
            </div>
            {links.length > 1 && <>
                <button type="button" className="video-links-toggle" aria-expanded={showLinks}
                        onClick={() => setShowLinks(!showLinks)}>
                    <span className="video-links-handle"/>
                    {links.length} links {showLinks ? "▴" : "▾"}
                </button>
                {showLinks && links.map((link, i) => (
                    <a key={i} className="video-link" href={link.url} target="_blank" rel="noopener noreferrer">
                        <span aria-hidden="true">▶</span>
                        {link.title}
                    </a>
                ))}
            </>}
        </div>
    );
};

export default Video;
