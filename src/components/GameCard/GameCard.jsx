import Card from "../Card";

// Kept a sepearate file for GameCard component for better organization and reusability
const GameCard = ({
    title = "Game Title",
    releaseDate = "DD/MM/YYYY",
    summary = "This is a brief summary of the game. lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    score = 9,
}) => {
    return (
        <Card className="flex flex-col sm:flex-row items-center justify-center w-full max-w-4xl mb-4 relative text-white p-0">
            <div className="bg-black h-32 w-full sm:h-40 sm:w-32 overflow-hidden flex items-center justify-center text-black font-bold text-xl shadow-md">
                {/* Add image or icon here if needed */}
                {/* In Api there was no Image kept alt image */}
                {/* <img src="" alt="Game image" /> */}
            </div>
            <div className="flex-1 min-w-0 p-5 sm:p-6 w-full">
                <h2 className="text-base sm:text-lg font-semibold leading-tight mb-1">
                    {title}
                </h2>
                <div className="text-sm sm:text-md text-gray-300 mb-2">
                    Release Date: {releaseDate}
                </div>
                <p
                    className="text-xs sm:text-sm text-gray-200 truncate whitespace-normal overflow-hidden"
                    style={{
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                    }}
                >
                    {summary}
                </p>
            </div>
            <div className="absolute md:static right-5 top-4 flex items-center ml-0 sm:ml-4 mr-0 sm:mr-6 mt-2 sm:mt-0">
                <div
                    className={`w-10 h-10 sm:w-10 sm:h-10 flex items-center justify-center ${
                        score > 1000
                            ? "rounded-lg w-16 sm:w-16"
                            : "rounded-full"
                    } bg-[#5691e6] text-white font-bold text-lg shadow`}
                >
                    {score}
                </div>
            </div>
        </Card>
    );
};

export default GameCard;

