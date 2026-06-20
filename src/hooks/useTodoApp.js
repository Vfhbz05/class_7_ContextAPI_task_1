import { useState, useMemo, useCallback } from 'react';
import { useGetTodos } from './useGetTodos';
import { useUpdateTodos } from './useUpdateTodos';
import { useAddTodos } from './useAddTodos';
import { useDeleteTodos } from './useDeleteTodos';
import { useSearchTodos } from './useSearchTodos';

export const useTodoApp = () => {
  const [todos, setTodos] = useState([]);
  const [sortAlphabet, setSortAlphabet] = useState(false);

  const {isTodoLoading, todosError} = useGetTodos(setTodos);
  const addTodos = useAddTodos(setTodos);

  const { debouncedSearch, setDebouncedSearch, filteredTodos } = useSearchTodos();
  const { isUpdating, requestUpdateTodo, error: errorUpdate } = useUpdateTodos(setTodos);
  const { isDeleting, requestDeleteTodo, errorDelete } = useDeleteTodos(setTodos);

  const displayTodos = useMemo(() => {
	const filtered = filteredTodos(todos, debouncedSearch);
    if (sortAlphabet) {
      return [...filtered].sort((a, b) => a.title.localeCompare(b.title));
    }
    return filtered;
  }, [todos, debouncedSearch, sortAlphabet, filteredTodos ]);

  const toggleSort = useCallback(() => setSortAlphabet(prev => !prev), []);

  const handleUpdateClick = useCallback((id, currentTitle) => {
    const newTitle = prompt("Отредактируйте текст задачи:", currentTitle);
    if (newTitle === null) return; 
    requestUpdateTodo(id, newTitle);
  }, [requestUpdateTodo])

  const todosContextValue = useMemo(()=> displayTodos, [displayTodos]);
  
  const uiContextValue = useMemo(() => ({
	sortAlphabet,
    isLoading: addTodos.isLoading,
    isUpdating,
    isDeleting,
    errorAdd: addTodos.errorAdd,
    errorUpdate,
    errorDelete,
	isTodoLoading, 
	todosError
  }), [
		sortAlphabet, 
		addTodos.isLoading, 
		isUpdating, 
		isDeleting, 
		addTodos.errorAdd, 
		errorUpdate, 
		errorDelete,
		isTodoLoading, 
		todosError
	]);
    

  
  const actionsContextValue = useMemo(()=>({
	setDebouncedSearch,
    toggleSort,
    handleUpdateClick,       
    handleDeleteClick: requestDeleteTodo,
    requestAddTodo: (...args) => addTodos.requestAddTodo(...args)
  }), [
		setDebouncedSearch,
		toggleSort, 
		handleUpdateClick, 
		requestDeleteTodo,
		addTodos
	]);

  return {
    todosContextValue,
    uiContextValue,
    actionsContextValue,
  };
};
