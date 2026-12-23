import {BrowserRouter, Route, Routes} from "react-router-dom";
import ErrorBoundary from "./ErrorBoundary";
import Matches from "./Matches";
import MatchPage from "./MatchPage";
import {MatchesViewProvider} from "./MatchesViewContext";
import Nav from "./Nav";
import {TelegramPromoBanner} from "./TelegramPromo";
import TeamPage from "./TeamPage";
import Teams from "./Teams";
import {ThemeProvider} from "./ThemeContext";

function App() {
    return <ThemeProvider>
        <MatchesViewProvider>
            <BrowserRouter>
                <Nav/>
                <TelegramPromoBanner/>
                <ErrorBoundary>
                    <Routes>
                        <Route path="/" element={<Matches/>}/>
                        <Route path="/:slug" element={<MatchPage/>}/>
                        <Route path="teams" element={<Teams/>}/>
                        <Route path="teams/:slug" element={<TeamPage/>}/>
                    </Routes>
                </ErrorBoundary>
            </BrowserRouter>
        </MatchesViewProvider>
    </ThemeProvider>;
}

export default App;
