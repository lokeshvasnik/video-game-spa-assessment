// Created a hook
export const fetchGames = async (filters = {}) => {
    const params = new URLSearchParams();

    if (filters.search) {
        params.append("search", filters.search);
    }

    const res = await fetch(
        `https://admin.edulatte.in/api/games?${params.toString()}`
    );

    const json = await res.json();

    return json.data.map((item) => ({
        id: item.id,
        title: item.attributes.name,
        score: Math.round(Number(item.attributes.rating)),
        releaseDate: new Date(item.attributes.firstReleaseDate).getFullYear(),
        summary: item.attributes.summary,
    }));
};
