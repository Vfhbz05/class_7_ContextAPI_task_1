import { useCallback, useState } from 'react';

export const useSearchTodos = () =>{
	const [debouncedSearch, setDebouncedSearch] = useState('');

  	const filteredTodos =  useCallback((todos, searchRequest) => {
		if (!searchRequest || !searchRequest.trim()) {
			return todos;
		}
		const lowerRequest = searchRequest.toLowerCase();
		return todos.filter(item => item.title.toLowerCase().includes(lowerRequest));
	}, []);

  return {
	debouncedSearch,
	setDebouncedSearch,
    filteredTodos
  };
};

