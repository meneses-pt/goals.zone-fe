import type {Match, Team, TeamDetail} from "../types";

// Set VITE_API_URL to point the site at another API (staging, a local Go server).
const API_URL: string = (import.meta.env.VITE_API_URL ?? "").trim() || "https://gogz.meneses.pt/api";

// A request the API doesn't answer in this long fails, instead of a spinner forever.
const REQUEST_TIMEOUT_MS = 10000;

export const PAGE_SIZE = 50;

type Params = Record<string, string | number>;

/** The API answered 404: the match or team doesn't exist. */
export class NotFoundError extends Error {
    constructor() {
        super("Not found");
        this.name = "NotFoundError";
    }
}

const getJson = async <T, >(path: string, params: Params = {}, signal?: AbortSignal): Promise<T> => {
    const url = new URL(API_URL + path);
    Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, String(v)));

    // Aborts on the caller's signal (unmount, new page) or on the timeout, whichever comes first.
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(new Error("The server took too long to answer")),
        REQUEST_TIMEOUT_MS);
    const onAbort = () => controller.abort(signal?.reason);
    signal?.addEventListener("abort", onAbort);
    try {
        const response = await fetch(url, {signal: controller.signal});
        if (response.status === 404) throw new NotFoundError();
        if (!response.ok) throw new Error(`The server answered ${response.status}`);
        return await response.json() as T;
    } catch (e) {
        // fetch rejects with a generic AbortError: report why it was aborted instead.
        if (controller.signal.aborted && controller.signal.reason instanceof Error) throw controller.signal.reason;
        throw e;
    } finally {
        clearTimeout(timer);
        signal?.removeEventListener("abort", onAbort);
    }
};

// Go answers null, or an empty 200 on a database error, where a list was expected.
const asList = <T, >(data: T[] | null | ""): T[] => (Array.isArray(data) ? data : []);

const slugPath = (slug: string) => encodeURIComponent(slug);

export const getMatchesList = async (offset = 0, signal?: AbortSignal): Promise<Match[]> =>
    asList(await getJson<Match[] | null>("/matches/", {limit: PAGE_SIZE, offset}, signal));

// An unknown slug: the API used to answer an empty object, and now answers 404. Both end up as the
// empty object, which the pages show as "doesn't exist".
const emptyIfNotFound = async <T, >(request: Promise<T>): Promise<T> => {
    try {
        return await request;
    } catch (e) {
        if (e instanceof NotFoundError) return {} as T;
        throw e;
    }
};

export const getMatchDetail = (slug: string, signal?: AbortSignal): Promise<Match> =>
    emptyIfNotFound(getJson<Match>(`/matches/${slugPath(slug)}`, {}, signal));

export const getMatchesWeekSearch = async (filter: string, signal?: AbortSignal): Promise<Match[]> =>
    asList(await getJson<Match[] | null>("/matches-search-week/", {filter}, signal));

export const getTeamsList = async (offset = 0, signal?: AbortSignal): Promise<Team[]> =>
    asList(await getJson<Team[] | null>("/teams/", {limit: PAGE_SIZE, offset}, signal));

export const getTeamsSearch = async (filter: string, signal?: AbortSignal): Promise<Team[]> =>
    asList(await getJson<Team[] | null>("/teams/", {filter}, signal));

export const getTeamDetail = (slug: string, offset = 0, signal?: AbortSignal): Promise<TeamDetail> =>
    emptyIfNotFound(getJson<TeamDetail>(`/teams/${slugPath(slug)}`, {limit: PAGE_SIZE, offset}, signal));
