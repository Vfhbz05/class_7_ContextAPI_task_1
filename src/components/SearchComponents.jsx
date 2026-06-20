import { useContext, useState, useMemo } from "react";
import { UiContext, ActionsContext } from "../context";
import styles from "../App.module.css";

function debounce(func, wait) {
	let timeout;
	return function(...args) {
		clearTimeout(timeout);
		timeout = setTimeout(() => func(...args), wait);
	};
}

export const SearchComponents = () => {
  const [localSearch, setLocalSearch] = useState('');

  const { setDebouncedSearch } = useContext(ActionsContext);

  const debounceSetSearch = useMemo(
		() => debounce((request)=>{
			setDebouncedSearch(request);
		}, 300), 
		[setDebouncedSearch]
	);
	
	const handleSearch = (event) => {
		const value = event.target.value;
		setLocalSearch(value); 
		debounceSetSearch(value);
	};
	
	const clearSearch = () => {
		setLocalSearch('');
		setDebouncedSearch('');
	};

  return (
    <div className={styles.searchBlock}>
      <h2>Поиск задач</h2>
      <input
        className={styles.searchInput}
        type="text"
        value={localSearch}
        onChange={handleSearch}
        placeholder="Введите текст для поиска..."
      />
      {localSearch && (
        <button className={styles.clearSearchBtn} onClick={clearSearch}>
          Очистить поиск
        </button>
      )}
    </div>
  );
};
