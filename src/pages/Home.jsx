
import { useState, useEffect } from 'react';

const Home = () => {
    const [advice, setAdvice] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('https://api.adviceslip.com/advice')
            .then((res) => res.json())
            .then((data) => {
                setAdvice(data.slip.advice);
                setLoading(false);
            })
            .catch((err) => {
                console.error('Error fetching advice:', err);
                setLoading(false);
            });
    }, []);

    return (
        <div className="flex flex-col items-center justify-center min-h-[calc(100vh-64px)] bg-gray-50 p-4">
            <div className="max-w-2xl text-center">
                <h1 className="text-4xl font-bold mb-6 text-gray-800">Welcome to Your Dashboard</h1>
                <div className="bg-white p-8 rounded-xl shadow-lg">
                    <h2 className="text-2xl font-semibold mb-4 text-purple-600">Daily Wisdom</h2>
                    {loading ? (
                        <p className="text-gray-500 animate-pulse">Loading advice...</p>
                    ) : (
                        <p className="text-xl italic text-gray-700">"{advice}"</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Home;
