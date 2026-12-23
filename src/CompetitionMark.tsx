import type {Competition} from "./types";
import {flagFor} from "./utils/competition";

/** The competition's logo, its country's flag while there is none, or nothing. */
const CompetitionMark = ({competition}: {competition: Competition}) => {
    if (competition.logo_file) {
        return <img src={competition.logo_file} alt="" className="competition-logo"/>;
    }
    const flag = flagFor(competition.country);
    return flag ? <span aria-hidden="true">{flag}</span> : null;
};

export default CompetitionMark;
