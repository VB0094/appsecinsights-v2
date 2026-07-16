import { BrowserRouter, Routes, Route } from "react-router-dom";

function DashboardPage() {
    return <h1>Dashboard</h1>;
}

function NotFoundPage() {
    return <h1>404 - Page Not Found</h1>;
}

export default function AppRouter() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<DashboardPage />} />
                <Route path="*" element={<NotFoundPage />} />
            </Routes>
        </BrowserRouter>
    );
}