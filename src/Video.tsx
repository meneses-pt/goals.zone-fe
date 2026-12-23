import {useCallback, useState} from "react";
import type {MouseEvent} from "react";
import {badgePlaceholder} from "./constants";
import type {Match, Video as VideoType} from "./types";
import {fullGoal} from "./utils/goals";
import {hostedOnReddit, redditPlaylist} from "./utils/reddit";
import {safeUrl} from "./utils/utils";
import VideoPlayer from "./VideoPlayer";
import "./Video.css";

// Outline only, so it stays quiet next to the score.
const RedditIcon = () => (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"
         strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <ellipse cx="12" cy="14.5" rx="8" ry="5.8"/>
        <circle cx="4.4" cy="12" r="1.9"/>
        <circle cx="19.6" cy="12" r="1.9"/>
        <path d="M12 8.7l1.3-5 4 .9"/>
        <circle cx="18.8" cy="4.9" r="1.5"/>
        <path d="M9.3 17c1.6 1.1 3.8 1.1 5.4 0"/>
        <path d="M9 13.4h.01M15 13.4h.01" strokeWidth="2.6"/>
    </svg>
);

interface Props {
    video: VideoType;
    match: Match;
    index: number;
    active: boolean; // the video a shared link points to
}

const Video = ({video, match, index, active}: Props) => {
    const post = safeUrl(video.reddit_link);
    const links = (video.mirrors ?? []).flatMap(m => {
        const url = safeUrl(m.url);
        if (!url) return [];
        // Videos on v.redd.it play here; other Reddit links go to the post.
        const playlist = redditPlaylist(url);
        const toPost = !playlist && post !== null && hostedOnReddit(url);
        return [{url: toPost ? post : url, toPost, playlist, title: m.title ?? "Mirror"}];
    });
    const firstIsPost = links[0]?.toPost ?? false;
    const [showLinks, setShowLinks] = useState(active);
    const [playing, setPlaying] = useState<string | null>(null);
    const closePlayer = useCallback(() => setPlaying(null), []);
    const goal = fullGoal(video, match);
    const team = goal?.side === "away" ? match.away_team : match.home_team;

    const openFirst = () => {
        // A post is opened by the anchor over the row: only a real tap on a link reaches the app.
        if (links[0]?.playlist) setPlaying(links[0].playlist);
        else if (links[0] && !firstIsPost) window.open(links[0].url, "_blank", "noopener,noreferrer");
    };
    const stop = (e: MouseEvent) => e.stopPropagation();

    return (
        <div id={`video${index}`} className={`video${active ? " video-active" : ""}`}
             data-permalink={video.simple_permalink}>
            <div className={`video-row${goal ? " video-goal" : ""}`} onClick={openFirst}>
                {firstIsPost && <a href={links[0].url} className="video-cover" aria-label={`Play ${video.title}`}
                                   title={video.title}/>}
                <button type="button" className="video-play" tabIndex={firstIsPost ? -1 : undefined}
                        aria-label={`Play ${video.title}`}
                        title={video.title}>▶</button>
                <span className="video-minute">{video.minute ? `${video.minute}'` : ""}</span>
                {goal ? <>
                    <img src={team.logo_file ?? badgePlaceholder} alt="" className="video-crest"/>
                    <span className="video-who">
                        <b>{goal.scorer}</b>
                        <span>{team.name}{goal.note && ` · ${goal.note}`}</span>
                    </span>
                    <span className="video-score">
                        <span className={goal.side === "home" ? "scored" : ""}>{goal.homeScore}</span>
                        -
                        <span className={goal.side === "away" ? "scored" : ""}>{goal.awayScore}</span>
                    </span>
                </> : (
                    <span className="video-title">{video.title}</span>
                )}
                <a href={safeUrl(video.reddit_link) ?? undefined} className="video-reddit" onClick={stop}
                   aria-label="Open the post on Reddit" title="Open the post on Reddit">
                    <RedditIcon/>
                </a>
            </div>
            {links.length > 1 && <>
                <button type="button" className="video-links-toggle" aria-expanded={showLinks}
                        onClick={() => setShowLinks(!showLinks)}>
                    <span className="video-links-handle"/>
                    {links.length} links {showLinks ? "▴" : "▾"}
                </button>
                {showLinks && links.map((link, i) => link.playlist ? (
                    <button key={i} type="button" className="video-link" onClick={() => setPlaying(link.playlist)}>
                        <span aria-hidden="true">▶</span>
                        {link.title}
                    </button>
                ) : (
                    <a key={i} className="video-link" href={link.url} rel="noopener noreferrer"
                       target={link.toPost ? undefined : "_blank"}>
                        <span aria-hidden="true">▶</span>
                        {link.title}
                    </a>
                ))}
            </>}
            {playing && <VideoPlayer src={playing} post={post} title={video.title} onClose={closePlayer}/>}
        </div>
    );
};

export default Video;
