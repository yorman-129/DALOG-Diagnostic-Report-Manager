
import { useUploadStore } from "@/store/useUploadStore";
import { Report } from "../types/report";

export function useMockUpload(onSuccess: (report: Report) => void) {
  const {setProgress, setStatus, setCurrentFile} = useUploadStore();
  const MAX_SIZE = 1024 * 1024 * 1024; // 1GB en bytes
  const upload = (file: File) => {
    setStatus("loading");
    setProgress(0);
    setCurrentFile(file);
    let progress = 0;
    const interval = setInterval(() => {
      progress = Math.min(progress + 10, 100);
      setProgress(progress);
    }, 200);

    setTimeout(() => {
      clearInterval(interval);

      const newReport: Report = {
        id: Date.now(),
        name: file.name,
        size: `${(file.size / 1024 / 1024).toFixed(1)} MB`,
        type: file.name.endsWith(".pdf") ? "Vibration" : "Thermal",
        date: new Date().toISOString().split("T")[0],
      };
      if (file.size > MAX_SIZE) {
        setStatus("error");
        return;
      }
      setStatus("success");
      onSuccess(newReport);
    }, 2000);
  };

  return { upload };
}
