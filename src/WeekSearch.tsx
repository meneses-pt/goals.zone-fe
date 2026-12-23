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
                    {match.competition.name}
                    <span className="light-text">{match.competition.country}</span>
                </p>
            )}
            <Match match={match} showDate={true}/>
        </>}
        placeholder="Search a match from the last 7 days"
        ariaLabel="Search a match from the last 7 days"
    />
);

export default WeekSearch;
