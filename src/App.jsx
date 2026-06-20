import styles from "./App.module.css";
import { TodosContext, UiContext, ActionsContext } from "./context";
import { useTodoApp } from "./hooks";
import {
  AddBlock,
  DeleteBlock,
  SearchComponents,
  TodoListComponent,
  UpdateBlock,
} from "./components";

function App() {
  const { todosContextValue, uiContextValue, actionsContextValue } = useTodoApp();

  return (
 <TodosContext.Provider value={todosContextValue}>
      <UiContext.Provider value={uiContextValue}>
        <ActionsContext.Provider value={actionsContextValue}>
          <div className={styles.app}>
            <SearchComponents />
            <TodoListComponent />
            <div className={styles.upperBlock}>
              <UpdateBlock />
              <AddBlock />
              <DeleteBlock />
            </div>
          </div>
        </ActionsContext.Provider>
      </UiContext.Provider>
    </TodosContext.Provider>
  );
}

export default App;
