import React from "react";
import Counter from "./components/Counter";
import Todolist from "./components/Todolist";
import Notebook from "./components/Notebook";
import AdminPanel from "./components/AdminPanel";

const App = () => {
  return (
    <div>
      <div>
        <Counter />
      </div>
      <div>
        <Todolist />
      </div>
      <div>
        <Notebook />
      </div>
      <div>
        <AdminPanel />
      </div>
    </div>
  );
};

export default App;
