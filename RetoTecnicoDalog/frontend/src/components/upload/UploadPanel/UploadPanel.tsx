import { DropZone } from '../DropZone/DropZone';
import { UploadStatus } from '../UploadStatus/UploadStatus';
import { useMockUpload } from '@/hooks/useMockUpload';
import { Report } from '@/types/report';
import style from "./UploadPanel.module.css";
import { useUploadStore } from '@/store/useUploadStore';

export function UploadPanel({ onNewReport }: { onNewReport: (r: Report) => void }) {
  const { upload } = useMockUpload(onNewReport);
  const { progress, status } = useUploadStore();

const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  const file = e.target.files?.[0];
    if (file) {
      upload(file);
    }
  }
  return (
    <div className={style.panel}>
      <DropZone onFileSelect={upload} />
      <UploadStatus progress={progress} status={status} />
      <input id="file-upload"
        type="file"
        className={style.fileInput}
        accept=".pdf,.csv" onChange={handleFileChange}/>
        
    </div>
  );
}
