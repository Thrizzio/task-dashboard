
import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

const TaskDetail = () => {
    const { id } = useParams();
    const [task, setTask] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch(`https://jsonplaceholder.typicode.com/todos/${id}`)
            .then((res) => res.json())
            .then((data) => {
                setTask(data);
                setLoading(false);
            })
            .catch((err) => {
                console.error('Error fetching task details:', err);
                setLoading(false);
            });
    }, [id]);

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-[50vh]">
                <p className="text-xl text-gray-500">Loading details...</p>
            </div>
        );
    }

    if (!task) {
        return (
            <div className="container mx-auto p-4 text-center">
                <p className="text-red-500">Task not found</p>
                <Link to="/tasks" className="text-blue-500 hover:underline mt-4 inline-block">
                    &larr; Back to Tasks
                </Link>
            </div>
        );
    }

    return (
        <div className="container mx-auto p-4 max-w-2xl">
            <Link to="/tasks" className="text-blue-600 hover:text-blue-800 mb-6 inline-block font-medium">
                &larr; Back to Tasks
            </Link>
            <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
                <div className="flex justify-between items-start mb-4">
                    <span className="text-sm text-gray-400">Task ID: {task.id}</span>
                    <span
                        className={`px-3 py-1 text-sm font-bold rounded-full ${task.completed
                                ? 'bg-green-100 text-green-800'
                                : 'bg-yellow-100 text-yellow-800'
                            }`}
                    >
                        {task.completed ? 'Completed' : 'Pending'}
                    </span>
                </div>
                <h1 className="text-3xl font-bold text-gray-800 mb-4">{task.title}</h1>
                <div className="mt-8 border-t pt-4">
                    <p className="text-gray-600">
                        <strong>User ID:</strong> {task.userId}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default TaskDetail;
