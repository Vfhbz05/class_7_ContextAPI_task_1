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
  
  const updateTodos = useUpdateTodos(setTodos);
  const addTodos = useAddTodos(setTodos);
  const deleteTodos = useDeleteTodos(setTodos);
  const searchTodos = useSearchTodos();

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

  const getCurrentList = () => {
    if (sortAlphvit || searchTodos.search) {
      return displayTodos;
    }
    return null;
  };

  const handleUpdate = () => {
    const currentList = getCurrentList();
    const listToUpdate = currentList !== null ? currentList : todos;
    updateTodos.requestUpdateTodo(listToUpdate);
  };

  const handleDelete = () => {
    const currentList = getCurrentList();
    const listToDelete = currentList !== null ? currentList : todos;
    deleteTodos.requestDeleteTodo(listToDelete);
  };

  const todosContextValue = todos;
  
  const uiContextValue = {
    search: searchTodos.search,
    sortAlphvit,
    displayTodos,
    addValue: addTodos.addValue,
    updateValue: updateTodos.updateValue,
    deleteValue: deleteTodos.deleteValue,
    isUpdating: updateTodos.isUpdating,
    isLoading: addTodos.isLoading,
    isDeleting: deleteTodos.isDeleting,
    errorUpdate: updateTodos.error,
    errorAdd: addTodos.errorAdd,
    errorDelete: deleteTodos.errorDelete
  };
  
  const actionsContextValue = {
    handleSearch: searchTodos.handleSearch,
    clearSearch: searchTodos.clearSearch,
    toggleSort,
    handleUpdate,
    handleDelete,
    handleUpdateInput: updateTodos.handleInput,
    onInput: addTodos.onInput,
    onDeleteInput: deleteTodos.onDeleteInput,
    requestAddTodo: addTodos.requestAddTodo,
  };

  return {
    todosContextValue,
    uiContextValue,
    actionsContextValue,
  };
};
