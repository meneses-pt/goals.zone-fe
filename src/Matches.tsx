import {PuffLoader} from "react-spinners";
import CompetitionMark from "./CompetitionMark";
import {overrideSpinner} from "./constants";
import ErrorMessage from "./ErrorMessage";
import usePaginatedList, {useInfiniteScroll} from "./hooks/usePaginatedList";
import Match from "./Match";
import {useMatchesView} from "./MatchesViewContext";
import {getMatchesList} from "./services/goalsZone.service";
import type {Match as MatchType} from "./types";
import {groupByDay, groupByDayAndCompetition} from "./utils/groupMatches";
import {convertToLocalDayLongStr, convertToLocalDayShortStr} from "./utils/utils";
import WeekSearch from "./WeekSearch";

const fetchMatchesPage = async (offset: number, signal: AbortSignal) => ({items: await getMatchesList(offset, signal)});

const Matches = () => {
    const {items, isLoading, error, loadMore, retry} = usePaginatedList<MatchType>(fetchMatchesPage);
    const nearEndRef = useInfiniteScroll(loadMore);
    const {view} = useMatchesView();

    // Reaching the tenth record before the end loads the next page.
    const trigger = items[items.length - 10];
    const renderMatch = (match: MatchType) => (
        <Match ref={match === trigger ? nearEndRef : undefined}
               key={match.slug ?? `${match.datetime}-${match.home_team.name}`} match={match}/>
    );
    const renderDay = (key: string, datetime: string | null, cards: React.ReactNode) => (
        <section key={key}>
            <div className="date-separator">
                <h2 className="mobile">{convertToLocalDayShortStr(datetime)}</h2>
                <h2 className="desktop">{convertToLocalDayLongStr(datetime)}</h2>
            </div>
            {cards}
        </section>
    );
    const content = view === "time"
        ? groupByDay(items).map(day => renderDay(day.key, day.datetime,
            <div className="competition-card">{day.matches.map(renderMatch)}</div>))
        : groupByDayAndCompetition(items).map(day => renderDay(day.key, day.datetime,
            day.competitions.map(({key, competition, matches}) => (
                <div className="competition-card" key={key}>
                    <div className="competition-header">
                        {competition ? <>
                            <CompetitionMark competition={competition}/>
                            <b>{competition.name}</b>
                            <span className="light-text">{competition.country}</span>
                        </> : <b>Other matches</b>}
                    </div>
                    {matches.map(renderMatch)}
                </div>
            ))));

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
