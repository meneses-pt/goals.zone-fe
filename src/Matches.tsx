import {PuffLoader} from "react-spinners";
import {overrideSpinner} from "./constants";
import ErrorMessage from "./ErrorMessage";
import usePaginatedList, {useInfiniteScroll} from "./hooks/usePaginatedList";
import Match from "./Match";
import {getMatchesList} from "./services/goalsZone.service";
import type {Match as MatchType} from "./types";
import {flagFor} from "./utils/competition";
import {groupByDayAndCompetition} from "./utils/groupMatches";
import {convertToLocalDayLongStr, convertToLocalDayShortStr} from "./utils/utils";
import WeekSearch from "./WeekSearch";

const fetchMatchesPage = async (offset: number, signal: AbortSignal) => ({items: await getMatchesList(offset, signal)});

const Matches = () => {
    const {items, isLoading, error, loadMore, retry} = usePaginatedList<MatchType>(fetchMatchesPage);
    const nearEndRef = useInfiniteScroll(loadMore);

    // Reaching the tenth record before the end loads the next page.
    const trigger = items[items.length - 10];
    const content = groupByDayAndCompetition(items).map(day => (
        <section key={day.key}>
            <div className="date-separator">
                <h2 className="mobile">{convertToLocalDayShortStr(day.datetime)}</h2>
                <h2 className="desktop">{convertToLocalDayLongStr(day.datetime)}</h2>
            </div>
            {day.competitions.map(({key, competition, matches}) => (
                <div className="competition-card" key={key}>
                    <div className="competition-header">
                        {competition ? <>
                            <span aria-hidden="true">{flagFor(competition.country)}</span>
                            <b>{competition.name}</b>
                            <span className="light-text">{competition.country}</span>
                        </> : <b>Other matches</b>}
                    </div>
                    {matches.map(match => (
                        <Match ref={match === trigger ? nearEndRef : undefined} key={match.slug ?? `${match.datetime}-${match.home_team.name}`} match={match}/>
                    ))}
                </div>
            ))}
        </section>
    ));

    return (
        <div className="container-fluid">
            <div className="col-12 col-md-9 col-xl-8 py-md-3 mx-auto bd-content bottom-margin top-padding">
                <div className="container">
                    <div className="list-top-spacing"/>
                    <div className="list-group infinite-container fade-in">
                        <WeekSearch/>
                        {content}
                    </div>
                    {isLoading && <PuffLoader cssOverride={overrideSpinner} color="#00bc8c"/>}
                    {error && <ErrorMessage message={error} onRetry={retry}/>}
                </div>
            </div>
        </div>
    );
};
export default Matches;
