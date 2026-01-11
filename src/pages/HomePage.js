import { Link } from "react-router-dom";

export const HomePage = () => {
    return (
        <div>
            <h1>Welcome to the Home Page</h1>
            <Link to="/counter">Go to Counter Page</Link>
            <br />
            <Link to="/todolist">Go to To-Do List Page</Link>
            <br />
            <Link to="/weather">Go to Weather Page</Link>
        </div>
    );
}