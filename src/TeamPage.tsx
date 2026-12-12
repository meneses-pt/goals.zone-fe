import {useCallback} from "react";
import {useParams} from "react-router-dom";
import {PuffLoader} from "react-spinners";
import {badgePlaceholder, overrideSpinner} from "./constants";
import ErrorMessage from "./ErrorMessage";
import usePaginatedList, {useInfiniteScroll} from "./hooks/usePaginatedList";
import Match from "./Match";
import NotFound from "./NotFound";
import {getTeamDetail} from "./services/goalsZone.service";
import type {Match as MatchType, Team} from "./types";

const TeamPage = () => {
    const slug = useParams().slug ?? "";

    const fetchPage = useCallback(async (offset: number, signal: AbortSignal) => {
        const {matches, ...team} = await getTeamDetail(slug, offset, signal);
        return {items: Array.isArray(matches) ? matches : [], extra: team};
    }, [slug]);
    const {items, extra: team, isLoading, error, loadMore, retry} = usePaginatedList<MatchType, Team>(fetchPage);
    const nearEndRef = useInfiniteScroll(loadMore);

    // The API answers an unknown slug with an empty team instead of a 404.
    if (team && !team.name) return <NotFound what="team"/>;

    return (
        <div className="container-fluid">
            <div className="col-12 col-md-9 col-xl-8 py-md-3 mx-auto bd-content bottom-margin top-padding">
                <div className="container">
                    <div className="list-group infinite-container fade-in">
                        {team && <>
                            <div className="mobile">
                                <h3 className="small-header mobile">
                                    <img src={team.logo_file ?? badgePlaceholder} alt={team.name}
                                         className="img-fluid detail-img-thumb-large" width="50"
                                         height="50"/>&nbsp; {team.name}
                                    <br/>
                                </h3>
                            </div>
                            <div className="desktop">
                                <h3 className="small-header">
                                    <span className="no-wrap">
                                        <img src={team.logo_file ?? badgePlaceholder} alt={team.name}
                                             className="img-fluid detail-img-thumb-large" width="50" height="50"/>&nbsp;
                                        <b>{team.name} </b>
                                    </span>
                                </h3>
                            </div>
                        </>}
                        {items.map((match, i) => (
                            // 10 records before the end
                            <Match ref={items.length === i + 10 ? nearEndRef : undefined} key={match.slug ?? i}
                                   match={match} showDate={true} withYear={true}/>
                        ))}
                    </div>
                    {isLoading && <PuffLoader cssOverride={overrideSpinner} color="#00bc8c"/>}
                    {error && <ErrorMessage message={error} onRetry={retry}/>}
                </div>
            </div>
        </div>
    );
};
export default TeamPage;
