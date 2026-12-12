import {PuffLoader} from "react-spinners";
import {overrideSpinner} from "./constants";
import ErrorMessage from "./ErrorMessage";
import usePaginatedList, {useInfiniteScroll} from "./hooks/usePaginatedList";
import {getTeamsList} from "./services/goalsZone.service";
import Team from "./Team";
import TeamSearch from "./TeamSearch";
import type {Team as TeamType} from "./types";

const fetchTeamsPage = async (offset: number, signal: AbortSignal) => ({items: await getTeamsList(offset, signal)});

const Teams = () => {
    const {items, isLoading, error, loadMore, retry} = usePaginatedList<TeamType>(fetchTeamsPage);
    const nearEndRef = useInfiniteScroll(loadMore);

    return (
        <div className="container-fluid">
            <div className="col-12 col-md-9 col-xl-8 py-md-3 mx-auto bd-content bottom-margin top-padding">
                <div className="container">
                    <div className="list-group infinite-container fade-in">
                        <h3>Teams</h3>
                        <br/>
                        <TeamSearch/>
                        <br/>
                        {items.map((team, i) => (
                            // 10 records before the end
                            <Team ref={items.length === i + 10 ? nearEndRef : undefined} key={team.slug ?? i}
                                  team={team}/>
                        ))}
                    </div>
                    {isLoading && <PuffLoader cssOverride={overrideSpinner} color="#00bc8c"/>}
                    {error && <ErrorMessage message={error} onRetry={retry}/>}
                </div>
            </div>
        </div>
    );
};
export default Teams;
