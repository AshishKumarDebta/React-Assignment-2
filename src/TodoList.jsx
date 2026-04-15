function TodoList() {
  const tasks = [
    { id: 1, task: "Learn React" },
    { id: 2, task: "Build App" },
    { id: 3, task: "Deplay App" },
    { id: 4, task: "Maintain the App" }
  ];

  return (
    <ul>
      {tasks.map((item) => (
        <li key={item.id}>
          {item.task} <button>Delete</button>
        </li>
      ))}
    </ul>
  );
}

export default TodoList;