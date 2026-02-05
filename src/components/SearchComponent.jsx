import styles from '../App.module.css';
import { AppContext } from '../context';
import {useContext} from 'react';

export const SearchComponents = () =>{
	const { search, handleSearch, clearSearch } = useContext(AppContext); 

	return(
			<div className={styles.searchBlock}>
				<h2>Поиск задач</h2>
				  <input
					className={styles.searchInput}
					type="text"
					value={search}
					onChange={handleSearch}
					placeholder="Введите текст для поиска..."
				  />
				  {search && (
					<button className={styles.clearSearchBtn} onClick={clearSearch}>
					  Очистить поиск
					</button>
				  )}
			  </div>
	)
}
