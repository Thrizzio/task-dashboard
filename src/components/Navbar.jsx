
import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <nav className="bg-gray-800 p-4 text-white">
            <div className="container mx-auto flex justify-between items-center">
                <h1 className="text-xl font-bold">Task Dashboard</h1>
                <div className="space-x-4">
                    <Link to="/" className="hover:text-gray-300 transition-colors">Home</Link>
                    <Link to="/tasks" className="hover:text-gray-300 transition-colors">Tasks</Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
