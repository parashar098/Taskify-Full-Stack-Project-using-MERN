import TaskCard from "./TaskCard";

const BoardView = ({ tasks }) => {
  if (!tasks?.length) {
    return (
      <div className='w-full py-10 text-center rounded-lg border border-dashed border-gray-300 dark:border-gray-700 bg-white dark:bg-[#1f1f1f]'>
        <p className='text-base text-gray-600 dark:text-gray-300'>
          No tasks found in database for this view.
        </p>
        <p className='text-sm text-gray-500 dark:text-gray-400 mt-1'>
          If this is a fresh setup, create tasks from an admin account or run the server seed command.
        </p>
      </div>
    );
  }

  return (
    <div className='w-full py-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 2xl:gap-10'>
      {tasks?.map((task, index) => (
        <TaskCard task={task} key={index} />
      ))}
    </div>
  );
};

export default BoardView;
