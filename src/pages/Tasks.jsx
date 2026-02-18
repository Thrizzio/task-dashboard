
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import TaskCard from '../components/TaskCard';

const Tasks = () => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/todos?_limit=10')
            .then((res) => res.json())
            .then((data) => {
                setTasks(data);
                setLoading(false);
            })
            .catch((err) => {
                console.error('Error fetching tasks:', err);
                setLoading(false);
            });
    }, []);

    return (
        <div className="container mx-auto p-4">
            <h1 className="text-3xl font-bold mb-6 text-gray-800">My Tasks</h1>
            {loading ? (
                <div className="text-center py-10">
                    <p className="text-xl text-gray-500">Loading tasks...</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {tasks.map((task) => (
                        <Link key={task.id} to={`/tasks/${task.id}`}>
                            <TaskCard task={task} />
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Tasks;
