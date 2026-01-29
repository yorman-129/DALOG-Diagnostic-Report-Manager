import { Report } from '@/types/report';
import { ReportRow } from '../ReportRow/ReportRow';
import styles from "./ReportList.module.css";


interface Props {
  reports: Report[];
}

export function ReportList({ reports }: Props) {


  return (
    <div className={styles.tableWrapper}>

   
    <table role="table" className={styles.table}>
      <thead>
        <tr className={styles.tr} >
          <th className={styles.th}>Nombre</th>
          <th className={styles.th}>Tipo</th>
          <th className={styles.th}>Tamaño</th>
          <th className={styles.th}>Fecha</th>
        </tr>
      </thead>
      <tbody>
        {reports.map((report,index) => (
          <ReportRow key={index} report={report} />
        ))}
      </tbody>
    </table> </div>
  );
}
