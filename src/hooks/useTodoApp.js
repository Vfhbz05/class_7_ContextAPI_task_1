import { useState, useMemo } from 'react';
import { useGetTodos } from './useGetTodos';
import { useUpdateTodos } from './useUpdateTodos';
import { useAddTodos } from './useAddTodos';
import { useDeleteTodos } from './useDeleteTodos';
import { useSearchTodos } from './useSearchTodos';

export const useTodoApp = () => {
  const [todos, setTodos] = useState([]);
  const [sortAlphvit, setSortAlphvit] = useState(false);

  useGetTodos(setTodos);
  
  const addTodos = useAddTodos(setTodos);
  const searchTodos = useSearchTodos();
  const { isUpdating, requestUpdateTodo, error: errorUpdate } = useUpdateTodos(setTodos);
  const { isDeleting, requestDeleteTodo, errorDelete } = useDeleteTodos(setTodos);

  const filteredTodosList = useMemo(() => {
    return searchTodos.filteredTodos(todos);
  }, [todos, searchTodos]);

  const displayTodos = useMemo(() => {
    if (sortAlphvit) {
      return [...filteredTodosList].sort((a, b) => a.title.localeCompare(b.title));
    }
    return filteredTodosList;
  }, [filteredTodosList, sortAlphvit]);

  const toggleSort = () => setSortAlphvit(prev => !prev);

  const handleUpdateClick = (id, currentTitle) => {
    const newTitle = prompt("Отредактируйте текст задачи:", currentTitle);
    if (newTitle === null) return; 
    requestUpdateTodo(id, newTitle);
  };

  const todosContextValue = displayTodos;
  
  const uiContextValue = {
    search: searchTodos.search,
    sortAlphvit,
	displayTodos,
    addValue: addTodos.addValue,
    isLoading: addTodos.isLoading,
    isUpdating,
    isDeleting,
    errorAdd: addTodos.errorAdd,
    errorUpdate,
    errorDelete
  };
  
  const actionsContextValue = {
    handleSearch: searchTodos.handleSearch,
    clearSearch: searchTodos.clearSearch,
    toggleSort,
    handleUpdateClick,       
    handleDeleteClick: requestDeleteTodo, 
    handleAddInput: addTodos.onInput,
    requestAddTodo: addTodos.requestAddTodo,
  };

  return {
    todosContextValue,
    uiContextValue,
    actionsContextValue,
  };
};
