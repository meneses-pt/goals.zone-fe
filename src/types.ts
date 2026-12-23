// Shapes of the Go API's answers (go_als.zone/entities/*.go). Fields the API sends as
// pointers can be null; slices it never filled come back as null, not [].

export interface Mirror {
    title: string | null;
    url: string | null;
}

export interface Video {
    title: string;
    reddit_link: string;
    simple_permalink: string;
    mirrors: Mirror[] | null;
    // Missing while the API is older than the site.
    minute?: string | null;
    goal?: Goal | null;
}

// What the video's title says about the goal. Any field can be null: the site then shows the title.
export interface Goal {
    type: "goal" | "own_goal" | "penalty_goal" | "disallowed" | "other";
    scorer: string | null;
    side: "home" | "away" | null;
    home_score: number | null;
    away_score: number | null;
}

export interface Competition {
    name: string;
    country: string | null;
    flag: string | null;
    logo_file?: string | null;
}

export interface Team {
    name: string;
    logo_file: string | null;
    slug: string | null;
}

export interface Match {
    slug: string | null;
    datetime: string | null;
    score: string | null;
    home_team_score: string | null;
    away_team_score: string | null;
    home_team: Team;
    away_team: Team;
    videos: Video[] | null;
    competition?: Competition | null;
}

export interface TeamDetail extends Team {
    matches: Match[] | null;
}
