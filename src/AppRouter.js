import { BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import { HomePage, CounterPage, ToDoListPage, WeatherPage} from './pages';

export const AppRouter = () => {
    return <Router>
        <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/counter" element={<CounterPage />} />
            <Route path="/todolist" element={<ToDoListPage />} />
            <Route path="/weather" element={<WeatherPage />} />
            <Route path="*" element={<h1>404 Not Found</h1>} />
        </Routes>
    </Router>;
}