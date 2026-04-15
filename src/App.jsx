import Dashboard from "./Dashboard";
import Counter from "./Counter";
import SearchBar from "./SearchBar";
import SecretMessage from "./SecretMessage";
import TodoList from "./TodoList";
import FormFocus from "./FormFocus";

function App() {
  return (
    <div className="app">
      <div className="section">
        <h2>Task 1</h2>
        <Dashboard />
      </div>

      <div className="section">
        <h2>Task 2</h2>
        <Counter />
      </div>

      <div className="section">
        <h2>Task 3</h2>
        <SearchBar />
      </div>

      <div className="section">
        <h2>Task 4</h2>
        <SecretMessage />
      </div>

      <div className="section">
        <h2>Task 5</h2>
        <TodoList />
      </div>

      <div className="section">
        <h2>Task 6</h2>
        <FormFocus />
      </div>
    </div>
  );
}

export default App;