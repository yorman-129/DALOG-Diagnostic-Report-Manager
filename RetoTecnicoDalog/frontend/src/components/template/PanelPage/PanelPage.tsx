"use client"
import { useMemo, useState } from 'react'
import { Report } from '@/types/report';
import { UploadPanel } from '@/src/components/upload/UploadPanel/UploadPanel';
import { mockReports } from '@/data/mockReports';
import { SearchBar } from '@/src/components/reports/SearchBar/SearchBar';
import { ReportList } from '@/src/components/reports/ReportList/ReportList';
import styles from './PanelPage.module.css';

export const PanelPage = () => {
  const [reports, setReports] = useState<Report[]>(mockReports);
   const [search, setSearch] = useState('');
 
   const filteredReports = useMemo(
     () => reports.filter(r => r.name.toLowerCase().includes(search.toLowerCase())),
     [reports, search]
   );
 
   return (
     <main className={styles.panelPage}>
       <SearchBar value={search} onChange={setSearch} />
       <div className={styles.contentPanel}>
       <ReportList reports={filteredReports} />
       <UploadPanel onNewReport={(r) => setReports(prev => [...prev, r])} />
       </div>
     </main>
   );
}
