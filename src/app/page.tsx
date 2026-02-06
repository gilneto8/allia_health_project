import Link from 'next/link';
import styles from './page.module.css';

export default function Home() {
  return (
    <div className={styles.container}>
      <main className={styles.main}>
        <header className={styles.header}>
          <h1 className={styles.title}>Patient Notes System</h1>
          <p className={styles.description}>
            Manage patients and their medical notes
          </p>
        </header>

        <div className={styles.quickstart}>
          <h2>Quick Start</h2>
          <p>Navigate to a patient's notes page by entering their patient ID in the URL:</p>
          <code className={styles.code}>/patients/[patientId]/notes</code>

          <h3>Example Patients</h3>
          <div className={styles.links}>
            <Link href="/patients/patient123/notes" className={styles.link}>
              Patient 123 Notes →
            </Link>
            <Link href="/patients/patient456/notes" className={styles.link}>
              Patient 456 Notes →
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
