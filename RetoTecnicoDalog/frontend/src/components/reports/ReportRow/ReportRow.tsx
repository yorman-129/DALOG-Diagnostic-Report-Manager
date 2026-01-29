import { Report } from '@/types/report';
import styles from "./ReportRow.module.css";

export function ReportRow({ report }: { report: Report }) {
  return (
    <tr className={styles.row}>
      <td>{report.name}</td>
      <td>{report.type}</td>
      <td>{report.size}</td>
      <td>{report.date}</td>
    </tr>
  );
}
