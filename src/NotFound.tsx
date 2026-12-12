const NotFound = ({what}: {what: "match" | "team"}) => (
    <div className="container-fluid">
        <div className="col-12 col-md-9 col-xl-8 py-md-3 mx-auto bd-content bottom-margin top-padding">
            <span className="center-text">
                <p className="big-text">&#x1F50D;</p>
                <p>This {what} doesn't exist (or no longer does).</p>
                <p><a href="/">See the latest matches</a></p>
            </span>
        </div>
    </div>
);

export default NotFound;
