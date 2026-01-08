import { ArrowUp, ChevronDown } from "lucide-react";
import Input from "../Input";

const FilterCard = ({ filters, setFilters }) => {
    return (
        <div className="w-full lg:w-72">
            <div className="bg-[#0e192b] p-4 sm:p-6 rounded-lg w-full lg:w-full text-white shadow-md">
                <h3 className="text-base sm:text-lg font-semibold mb-4 font-heading">
                    Filter Results
                </h3>

                <Input
                    label="Name (contains)"
                    id="filter-name"
                    placeholder="Text string"
                    value={filters.search}
                    onChange={(e) =>
                        setFilters((prev) => ({
                            ...prev,
                            search: e.target.value,
                        }))
                    }
                />

                <Input
                    label="Minimum Score"
                    id="filter-score"
                    type="number"
                    min={1}
                    max={10}
                    placeholder="1 - 10"
                    value={filters.minScore}
                    onChange={(e) =>
                        setFilters((prev) => ({
                            ...prev,
                            minScore: e.target.value
                                ? Number(e.target.value)
                                : "",
                        }))
                    }
                />

                <div className="mb-4">
                    <label className="block text-sm mb-1">Order by</label>
                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            className={`p-2 rounded border border-[#28304a] focus:outline-none focus:ring-2 focus:ring-blue-400 ${
                                filters.orderDir === "asc"
                                    ? "bg-[#5691e6]"
                                    : "bg-[#182b48]"
                            }`}
                            onClick={() =>
                                setFilters((prev) => ({
                                    ...prev,
                                    orderDir:
                                        prev.orderDir === "asc"
                                            ? "desc"
                                            : "asc",
                                }))
                            }
                        >
                            <ArrowUp
                                strokeWidth={3}
                                className={
                                    filters.orderDir === "asc"
                                        ? ""
                                        : "rotate-180"
                                }
                            />
                        </button>

                        <div className="relative flex-1">
                            <select
                                value={filters.orderBy}
                                onChange={(e) =>
                                    setFilters((prev) => ({
                                        ...prev,
                                        orderBy: e.target.value,
                                    }))
                                }
                                className="appearance-none w-full px-3 py-2 rounded bg-[#182b48] border border-[#28304a] text-white focus:outline-none focus:ring-2 focus:ring-blue-400 pr-8"
                            >
                                <option value="releaseDate">
                                    Release Date
                                </option>
                                <option value="score">Score</option>
                                <option value="title">Name</option>
                            </select>

                            <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-gray-400">
                                <ChevronDown strokeWidth={4} size={18} />
                            </span>
                        </div>
                    </div>
                </div>

                <div className="flex justify-end">
                    <button
                        type="button"
                        className="w-28 mt-2 py-2 rounded bg-[#5691e6] text-white font-semibold transition-colors"
                        onClick={() =>
                            setFilters({
                                search: "",
                                minScore: "",
                                orderBy: "releaseDate",
                                orderDir: "asc",
                            })
                        }
                    >
                        Clear
                    </button>
                </div>
            </div>
        </div>
    );
};

export default FilterCard;
