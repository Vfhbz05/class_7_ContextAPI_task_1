import { useContext } from "react";
import { UiContext, ActionsContext } from "../context";
import styles from "../App.module.css";

export const SearchComponents = () => {
  const { search } = useContext(UiContext);
  const {handleSearch, clearSearch} = useContext(ActionsContext)

  return (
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
  );
};
