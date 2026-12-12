import {forwardRef} from "react";
import {badgePlaceholder} from "./constants";
import type {Team as TeamType} from "./types";

const Team = forwardRef<HTMLDivElement, {team: TeamType}>(({team}, ref) => (
    <div className="infinite-item" ref={ref}>
        <a className="list-group-item list-group-item-action list-group-flex" href={`/teams/${team.slug}`}>
            <div className="list-match-result">
                <img src={team.logo_file ?? badgePlaceholder} alt={team.name}
                     className="img-fluid detail-img-thumb" width="30" height="30"/>&nbsp;
                <b>{team.name} </b>
            </div>
        </a>
    </div>
));

export default Team;
