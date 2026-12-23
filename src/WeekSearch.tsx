import CompetitionMark from "./CompetitionMark";
import Match from "./Match";
import SearchSelect from "./SearchSelect";
import {getMatchesWeekSearch} from "./services/goalsZone.service";
import type {Match as MatchType} from "./types";

const WeekSearch = () => (
    <SearchSelect<MatchType>
        search={filter => getMatchesWeekSearch(filter)}
        render={match => <>
            {match.competition && (
                <p className="match-competition">
                    <CompetitionMark competition={match.competition}/>
                    <b>{match.competition.name}</b>
                    <span className="light-text">{match.competition.country}</span>
                </p>
            )}
            <Match match={match} showDate={true}/>
        </>}
        placeholder="Team or competition, last 7 days"
        ariaLabel="Team or competition, last 7 days"
    />
);

export default WeekSearch;
