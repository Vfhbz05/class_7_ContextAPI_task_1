import { useState } from "react";
import styles from "./App.module.css";
import { useGetTodos } from "./hooks/useGetTodos";
import { useUpdateTodos } from "./hooks/useUpdateTodos";
import { useAddTodos } from "./hooks/useAddTodos";
import { useDeleteTodos } from "./hooks/useDeleteTodos";
import { useSearchTodos } from "./hooks/useSearchTodos";
import { AppContext } from "./context";
import { AddBlock, DeleteBlock, SearchComponents, TodoListComponent, UpdateBlock } from "./components"; 


function App() {
  const [todo, setTodo] = useState([]);
  const [sortAlphvit, setSortAlphvit] = useState(false);
  
  useGetTodos(setTodo);
  const { isUpdating, inputValue, handleInput, requestUpdateTodo, error } =
    useUpdateTodos(todo, setTodo);
  const { requestAddTodo, isLoading, onInput, addValue, errorAdd } =
    useAddTodos(setTodo);
  const { requestDeleteTodo, onDeleteInput, isDeleting, errorDelete, deleteValue} = useDeleteTodos(todo, setTodo);
  const { search,  handleSearch, filteredTodos, clearSearch } = useSearchTodos();

  const filterResult = filteredTodos(todo, search);
  
  let displayTodos;

  if (sortAlphvit) {
    displayTodos = [...filterResult].sort((a, b) => {
      return a.title.localeCompare(b.title);
    });
  } else {
    displayTodos = filterResult;
  }

  const toggleSort = () => {
    setSortAlphvit(!sortAlphvit);
  };
  
  const handleUpdate = () => {
    if (sortAlphvit || search) {
      requestUpdateTodo(displayTodos);
    } else {
      requestUpdateTodo();
    }
  };

  const handleDelete = () => {
    if (sortAlphvit || search) {
      requestDeleteTodo(displayTodos);
    } else {
      requestDeleteTodo();
    }
  };

  return (
	<AppContext.Provider value = {{
		setTodo, 
		todo, 
		search, 
		handleSearch, 
		clearSearch, 
		toggleSort,
		sortAlphvit, 
		displayTodos, 
		inputValue, 
		handleInput, 
		isUpdating, 
		handleUpdate, 
		error, 
		requestAddTodo, 
		isLoading, 
		onInput, 
		addValue,
		errorAdd, 
		onDeleteInput, 
		isDeleting, 
		errorDelete, 
		deleteValue, 
		handleDelete 
		}}>
    <div className={styles.app}>
      <SearchComponents />
	  <TodoListComponent/> 
       
        <div className={styles.upperBlock}>
			<UpdateBlock/>
			<AddBlock/>
			<DeleteBlock/>
        </div>
      </div>
	  </AppContext.Provider>
  );
}

export default App;
