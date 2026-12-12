import Match from "./Match";
import SearchSelect from "./SearchSelect";
import {getMatchesWeekSearch} from "./services/goalsZone.service";
import type {Match as MatchType} from "./types";

const WeekSearch = () => (
    <SearchSelect<MatchType>
        search={filter => getMatchesWeekSearch(filter)}
        render={match => <Match match={match} showDate={true}/>}
        placeholder="Search a match from the last 7 days"
        ariaLabel="Search a match from the last 7 days"
    />
);

export default WeekSearch;
