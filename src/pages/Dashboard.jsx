import { useEffect, useState } from "react";
import { fetchGames } from "../services/gamesApi";

import GameCard from "../components/GameCard/GameCard";
import FilterCard from "../components/FilterCard/FilterCard";

const Dashboard = () => {
    const [games, setGames] = useState([]);
    const [filters, setFilters] = useState({
        search: "",
        minScore: "",
        orderBy: "releaseDate",
        orderDir: "asc",
    });

    // Fetch games once
    useEffect(() => {
        fetchGames().then(setGames);
    }, []);

    // Filter and sort games
    const filteredGames = games
        .filter((game) =>
            game.title.toLowerCase().includes(filters.search.toLowerCase())
        )
        .filter((game) =>
            filters.minScore ? game.score >= filters.minScore : true
        )
        .sort((a, b) => {
            const { orderBy, orderDir } = filters;
            let valA = a[orderBy];
            let valB = b[orderBy];

            if (orderBy === "title") {
                valA = valA.toLowerCase();
                valB = valB.toLowerCase();
                return orderDir === "asc"
                    ? valA.localeCompare(valB)
                    : valB.localeCompare(valA);
            }

            return orderDir === "asc" ? valA - valB : valB - valA;
        });

    return (
        <div>
            <div className="flex flex-col lg:flex-row gap-4">
                <div className="w-full lg:w-auto mb-4 md:mb-0">
                    <FilterCard filters={filters} setFilters={setFilters} />
                </div>
                <div className="flex-1 space-y-4">
                    {filteredGames.length > 0 ? (
                        filteredGames.map((game) => (
                            <GameCard key={game.id} {...game} />
                        ))
                    ) : (
                        <p className="text-gray-400">No games found</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
