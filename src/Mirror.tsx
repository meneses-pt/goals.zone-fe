import type {Mirror as MirrorType} from "./types";
import {safeUrl} from "./utils/utils";

const Mirror = ({mirror}: {mirror: MirrorType}) => {
    const url = safeUrl(mirror.url);
    if (!url) return null;
    return (
        <div className="list-group-item no-padding list-group-item-action mirror-item">
            <a className="list-group-item-left-link mirror-link" target="_blank" rel="noopener noreferrer" href={url}>
                {mirror.title ?? "Mirror"}
            </a>
        </div>
    );
};

export default Mirror;
