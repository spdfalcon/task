'use client';
import Link from 'next/link';
import styles from './Home.module.scss';
import { useAuthContext } from '@/context/AuthContext';

export default function Home() {
  const { user } = useAuthContext();
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <h1 className={styles.title}>فلو احراز هویت ساده با Next.js</h1>
        <p className={styles.subtitle}>ورود با شماره موبایل، دریافت کاربر ساختگی، ذخیره‌سازی در مرورگر و محافظت از داشبورد</p>
        <div className={styles.actions}>
          {!user && (
            <Link className={`${styles.linkButton} ${styles.primary}`} href="/auth">شروع ورود</Link>
          )}
          <Link className={styles.linkButton} href="/dashboard">مشاهده داشبورد</Link>
        </div>
      </section>
    </main>
  );
}
