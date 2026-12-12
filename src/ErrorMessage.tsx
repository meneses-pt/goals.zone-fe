interface Props {
    message: string;
    onRetry?: () => void;
}

const ErrorMessage = ({message, onRetry}: Props) => (
    <span className="center-text">
        <p className="big-text">&#x1F635;</p>
        <p>Something went wrong with your request</p>
        <p className="small-text">({message})</p>
        {onRetry && (
            <button type="button" className="btn btn-success btn-sm" onClick={onRetry}>Try again</button>
        )}
    </span>
);

export default ErrorMessage;
