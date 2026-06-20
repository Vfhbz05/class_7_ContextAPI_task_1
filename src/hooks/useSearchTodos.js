import { useMemo, useState } from 'react';

function debounce(func, wait) {
  	let timeout;
  	return function(...args) {
   	 	clearTimeout(timeout);
   	 	timeout = setTimeout(() => func(...args), wait);
 	};
}

export const useSearchTodos = () =>{
	const [search, setSearch] = useState('');
	const [searchInputValue, setSearchInputValue] = useState('');
	

	const debounceSetSearch = useMemo(
		() => debounce((request)=>{
			setSearch(request);
		}, 300), []);
	
	const handleSearch = (event) => {
		const value = event.target.value;
		setSearchInputValue(value);
		debounceSetSearch(event.target.value);
  };

  	const filteredTodos = (todos) => {
    if (!search || !search.trim()) {
      return todos;
    }
	
    const lowerRequest = search.toLowerCase();
    return todos.filter(item => item.title.toLowerCase().includes(lowerRequest));
};

	const clearSearch = () => {
		setSearchInputValue('');
    	setSearch('');
  	};

  return {
    search: searchInputValue,
    handleSearch,
    filteredTodos,
    clearSearch
  };
};

