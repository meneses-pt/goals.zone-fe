import React, {createContext, useCallback, useContext, useEffect, useState} from "react";
import {getCookie, setCookie} from "./utils/cookies";

// How the home page lists matches: grouped by competition, or by kick-off time alone.
type MatchesView = "competition" | "time";

interface MatchesViewContextType {
    view: MatchesView;
    toggleView: () => void;
}

const MatchesViewContext = createContext<MatchesViewContextType>({
    view: "competition",
    toggleView: () => {},
});

export const useMatchesView = () => useContext(MatchesViewContext);

export const MatchesViewProvider: React.FC<{ children: React.ReactNode }> = ({children}) => {
    const [view, setView] = useState<MatchesView>(() => (getCookie("matches_view") === "time" ? "time" : "competition"));

    useEffect(() => {
        setCookie("matches_view", view);
    }, [view]);

    const toggleView = useCallback(() => {
        setView((prev) => (prev === "competition" ? "time" : "competition"));
    }, []);

    return (
        <MatchesViewContext.Provider value={{view, toggleView}}>
            {children}
        </MatchesViewContext.Provider>
    );
};
