import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import BoardPage from "./pages/BoardPage";
import TaskDetailPage from "./pages/TaskDetailPage";

export default function App() {
  return (
    <BrowserRouter>
      <header>
        <Link to="/" style={{ color: "inherit", textDecoration: "none" }}>
          <h1>TaskFlow</h1>
        </Link>
      </header>
      <Routes>
        <Route path="/"          element={<BoardPage />} />
        <Route path="/tasks/:id" element={<TaskDetailPage />} />
      </Routes>
    </BrowserRouter>
  );
}
