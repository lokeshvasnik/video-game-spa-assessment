import { Link } from "react-router-dom";

const Header = () => {
    return (
        <nav className="w-full py-6 sm:py-10">
            <ul className="m-0 p-0 list-none flex flex-col sm:flex-row items-center gap-2 sm:gap-5">
                <li className="relative w-full sm:w-auto">
                    <Link
                        to="/"
                        className="uppercase absolute bottom-2 opacity-5 -left-2 sm:-left-6 text-3xl sm:text-5xl text-slate-50 font-bold"
                    >
                        Video
                    </Link>
                    <Link
                        to="/"
                        className="uppercase text-lg sm:text-2xl text-white no-underline  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded"
                    >
                        video games
                    </Link>
                </li>
                <li className="w-full sm:w-auto">
                    <Link
                        to="/contact"
                        className="uppercase text-lg sm:text-2xl text-white no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded"
                    >
                        contact
                    </Link>
                </li>
            </ul>
        </nav>
    );
};

export default Header;
