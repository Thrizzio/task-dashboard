
const TaskCard = ({ task }) => {
    return (
        <div className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow border border-gray-200">
            <h3 className="text-lg font-semibold truncate" title={task.title}>
                {task.title}
            </h3>
            <div className="flex items-center mt-2">
                <span
                    className={`px-2 py-1 text-xs font-bold rounded-full ${task.completed
                            ? 'bg-green-100 text-green-800'
                            : 'bg-yellow-100 text-yellow-800'
                        }`}
                >
                    {task.completed ? 'Completed' : 'Pending'}
                </span>
            </div>
        </div>
    );
};

export default TaskCard;
