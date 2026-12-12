import {PuffLoader} from "react-spinners";
import {overrideSpinner} from "./constants";
import ErrorMessage from "./ErrorMessage";
import usePaginatedList, {useInfiniteScroll} from "./hooks/usePaginatedList";
import Match from "./Match";
import {getMatchesList} from "./services/goalsZone.service";
import type {Match as MatchType} from "./types";
import {convertToDateStr} from "./utils/utils";
import WeekSearch from "./WeekSearch";

const fetchMatchesPage = async (offset: number, signal: AbortSignal) => ({items: await getMatchesList(offset, signal)});

const Matches = () => {
    const {items, isLoading, error, loadMore, retry} = usePaginatedList<MatchType>(fetchMatchesPage);
    const nearEndRef = useInfiniteScroll(loadMore);

    const days = items.map(match => convertToDateStr(match.datetime));
    const content = items.map((match, i) => (
        <Match
            // 10 records before the end
            ref={items.length === i + 10 ? nearEndRef : undefined}
            key={match.slug ?? i}
            match={match}
            showDateSeparator={i === 0 || days[i - 1] !== days[i]}
            isLastOfDay={i === items.length - 1 || days[i + 1] !== days[i]}
        />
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
