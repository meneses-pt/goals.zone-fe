import type {Competition, Match} from "../types";
import {competitionKey} from "./competition";
import {convertToDateStr} from "./utils";

export interface CompetitionGroup {
    key: string;
    competition: Competition | null;
    matches: Match[];
}

export interface Day {
    key: string;
    datetime: string | null;
    competitions: CompetitionGroup[];
}

/**
 * The list comes newest first. Grouped by the visitor's day and then by competition, so the
 * competition with the most recent match comes first.
 */
export const groupByDayAndCompetition = (matches: Match[]): Day[] => {
    const days = new Map<string, {datetime: string | null; competitions: Map<string, CompetitionGroup>}>();
    matches.forEach(match => {
        const dayKey = convertToDateStr(match.datetime, true);
        let day = days.get(dayKey);
        if (!day) days.set(dayKey, day = {datetime: match.datetime, competitions: new Map()});
        const key = competitionKey(match.competition);
        let group = day.competitions.get(key);
        if (!group) day.competitions.set(key, group = {key, competition: match.competition ?? null, matches: []});
        // Stages of one competition can differ: any of them with a logo gives the header its logo.
        if (!group.competition?.logo_file && match.competition?.logo_file) group.competition = match.competition;
        group.matches.push(match);
    });
    return Array.from(days, ([key, day]) => ({
        key, datetime: day.datetime, competitions: Array.from(day.competitions.values()),
    }));
};

/** The same list by the visitor's day alone, keeping the API's order (newest first). */
export const groupByDay = (matches: Match[]) => {
    const days = new Map<string, {datetime: string | null; matches: Match[]}>();
    matches.forEach(match => {
        const dayKey = convertToDateStr(match.datetime, true);
        let day = days.get(dayKey);
        if (!day) days.set(dayKey, day = {datetime: match.datetime, matches: []});
        day.matches.push(match);
    });
    return Array.from(days, ([key, day]) => ({key, ...day}));
};
