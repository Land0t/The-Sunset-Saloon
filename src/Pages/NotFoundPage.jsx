import { Link } from "react-router"

export default function NotFoundPage() {
    return (
    <div>
        <h1>Error 404 - Page Not Found</h1>
        <p>Sorry, pardner, I have no idea what you're talking about! Click the link to head back to the bar</p>
        <Link to="/">Back to Home</Link>
    </div>
    );
}