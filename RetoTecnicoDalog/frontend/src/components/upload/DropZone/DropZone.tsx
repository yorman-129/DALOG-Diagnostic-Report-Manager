import style from "./DropZone.module.css";

interface Props {
  onFileSelect: (file: File) => void;
}

export function DropZone({ onFileSelect }: Props) {
  
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    console.log(file, "fileeee")
    if (file) onFileSelect(file);
  };

  return (
    <div className={style.dropZone}
      onDrop={handleDrop}
      onDragOver={(e) => e.preventDefault()}
      tabIndex={0}
      role="button"
      aria-label="Zona de carga de archivos"
    >
      Arrastra y suelta el archivo aquí o haz clic en seleccionar archivo
    </div>
  );
}
