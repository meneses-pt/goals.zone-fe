import {useEffect, useRef, useState} from "react";
import {createPortal} from "react-dom";
import "./VideoPlayer.css";

interface Props {
    src: string; // HLS master playlist
    post: string | null; // where to go when the video won't play
    title: string;
    onClose: () => void;
}

/** A video over the page. hls.js (loaded on first use) where the browser allows it, else its own HLS. */
const VideoPlayer = ({src, post, title, onClose}: Props) => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [failed, setFailed] = useState(false);

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [onClose]);

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;
        let destroy: (() => void) | undefined;
        let closed = false;
        // Refused while the library was loading, or by the browser's autoplay rules: the controls stay.
        const play = () => video.play()?.catch(() => undefined);
        const playNatively = () => {
            video.src = src;
            play();
        };
        import("hls.js").then(({default: Hls}) => {
            if (closed) return;
            if (!Hls.isSupported()) {
                playNatively();
                return;
            }
            const hls = new Hls({autoStartLoad: false});
            destroy = () => hls.destroy();
            hls.on(Hls.Events.MANIFEST_PARSED, () => {
                // Start on the best rendition; it still steps down if the connection can't keep up.
                hls.startLevel = hls.levels.length - 1;
                hls.startLoad();
                play();
            });
            hls.on(Hls.Events.ERROR, (_event, data) => {
                if (data.fatal) {
                    hls.destroy();
                    setFailed(true);
                }
            });
            hls.loadSource(src);
            hls.attachMedia(video);
        }).catch(() => {
            if (!closed) playNatively();
        });
        return () => {
            closed = true;
            destroy?.();
        };
    }, [src]);

    return createPortal(
        <div className="player" role="dialog" aria-modal="true" aria-label={title} onClick={onClose}>
            <div className="player-box" onClick={e => e.stopPropagation()}>
                <button type="button" className="player-close" aria-label="Close" onClick={onClose}>✕</button>
                {failed
                    ? <p className="player-failed">This video can't be played here.</p>
                    : <video ref={videoRef} controls playsInline onError={() => setFailed(true)}/>}
                <p className="player-title">{title}</p>
                {post && <a className="player-post" href={post} rel="noopener noreferrer">Open the post on Reddit</a>}
            </div>
        </div>,
        document.body
    );
};

export default VideoPlayer;
