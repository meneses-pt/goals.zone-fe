import React from "react";
import {Accordion} from "react-bootstrap";
import Mirror from "./Mirror";
import type {Video as VideoType} from "./types";
import {safeUrl} from "./utils/utils";
import "./Video.css";

const Video = ({video, index}: {video: VideoType, index: number}) => {
    const mirrors = video.mirrors ?? [];

    const handleHeaderClick = (event: React.MouseEvent) => {
        // Auto-open if exactly 1 mirror
        if (mirrors.length === 1) {
            event.preventDefault();
            const url = safeUrl(mirrors[0].url);
            if (url) window.open(url, "_blank", "noopener,noreferrer");
        }
    };

    return (
        <Accordion.Item eventKey={`${index}`} className="video">
            <Accordion.Header
                data-permalink={video.simple_permalink}
                onClick={handleHeaderClick}
            >
                <div id={`video${index}`} className="list-group-item no-padding list-group-item-action">
                    <span className="btn btn-link list-group-item-left-link">
                        {video.title}
                    </span>
                    <a href={safeUrl(video.reddit_link) ?? undefined} className="list-group-small-link"
                       onClick={evt => evt.stopPropagation()}>
                        <img alt="reddit" src="/images/reddit_logo.png" className="list-group-img"/>
                    </a>
                </div>
            </Accordion.Header>
            {mirrors.length > 1 && (
                <Accordion.Body>
                    <div className="list-group mirror-list">
                        {mirrors.map((m, i) => <Mirror key={`mirror${index}-${i}`} mirror={m}/>)}
                    </div>
                </Accordion.Body>
            )}
        </Accordion.Item>
    );
};

export default Video;
