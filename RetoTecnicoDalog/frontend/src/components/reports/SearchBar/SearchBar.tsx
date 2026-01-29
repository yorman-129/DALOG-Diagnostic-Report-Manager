interface Props {
  value: string;
  onChange: (value: string) => void;
}

import styles from "./SearchBar.module.css";

export function SearchBar({ value, onChange }: Props) {
  return (
    <div className={styles.searchBar}>
<input  className={styles.searchInput}
      type="text"
      placeholder="Buscar reportes..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      aria-label="Buscar reportes"
    />
    </div>
    
  );
}
