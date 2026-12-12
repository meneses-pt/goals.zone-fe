import SearchSelect from "./SearchSelect";
import {getTeamsSearch} from "./services/goalsZone.service";
import Team from "./Team";
import type {Team as TeamType} from "./types";

const TeamSearch = () => (
    <SearchSelect<TeamType>
        search={filter => getTeamsSearch(filter)}
        render={team => <Team team={team}/>}
        placeholder="Search a team"
        ariaLabel="Search a team"
    />
);

export default TeamSearch;
