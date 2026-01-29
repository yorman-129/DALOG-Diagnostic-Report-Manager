import styles from "./UploadStatus.module.css";

interface Props {
  progress: number;
  status: 'idle' | 'loading' | 'success' | 'error';
}

export function UploadStatus({ progress, status }: Props) {
  if (status === 'idle') return null;

  return (
    <div aria-live="polite" className={styles.status}>
      {status === 'loading' && <p className={styles.loading}>Cargando... {progress}%</p>}
      {status === 'success' && <p className={styles.success}>✅ ¡Carga exitosa!</p>}
      {status === 'error' && <p className={styles.error}>❌ Error al subir archivo</p>}
    </div>
  );
}
