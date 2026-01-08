import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Contact from "./pages/Contact";
import Header from "./components/Header/Header";

const App = () => {
    return (
        <Router>
            <main className="bg-[#16213a] font-body text-text min-h-screen max-w-[1200px] mx-auto px-2 sm:px-4">
                <Header />
                <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/contact" element={<Contact />} />
                </Routes>
            </main>
        </Router>
    );
};

export default App;
