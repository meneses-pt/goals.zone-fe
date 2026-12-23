import type {Goal, Match, Video} from "../types";

export interface FullGoal {
    scorer: string;
    side: "home" | "away";
    homeScore: number;
    awayScore: number;
    note: "own goal" | "pen." | null;
}

/**
 * The goal to show in place of the title: only when the minute, scorer, side and score are all
 * known and the score fits the match (which can lag behind a goal just posted).
 */
export const fullGoal = (video: Video, match: Match): FullGoal | null => {
    const g: Goal | null | undefined = video.goal;
    if (!g || !video.minute || g.type === "disallowed" || g.type === "other") return null;
    if (!g.scorer || !g.side || g.home_score === null || g.away_score === null) return null;
    if (match.home_team_score === null || match.away_team_score === null) return null;
    if (g.home_score > Number(match.home_team_score) || g.away_score > Number(match.away_team_score)) return null;
    const note = g.type === "own_goal" ? "own goal" : g.type === "penalty_goal" ? "pen." : null;
    return {scorer: g.scorer, side: g.side, homeScore: g.home_score, awayScore: g.away_score, note};
};

// "45+2" sorts after 45 and before 46.
const minuteValue = (minute: string | null | undefined): number | null => {
    const parts = /^(\d+)(?:\+(\d+))?$/.exec(minute ?? "");
    return parts ? Number(parts[1]) + Number(parts[2] ?? 0) / 100 : null;
};

/** By minute; a video without one stays after the one published before it. */
export const sortByMinute = (videos: Video[]): Video[] => {
    let last = 0;
    return videos
        .map(video => {
            last = minuteValue(video.minute) ?? last;
            return {video, at: last};
        })
        .sort((a, b) => a.at - b.at)
        .map(({video}) => video);
};
