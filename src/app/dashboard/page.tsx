'use client';
import Image from 'next/image';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthContext } from '@/context/AuthContext';
import Button from '@/components/common/Button/Button';
import styles from './Dashboard.module.scss';

export default function DashboardPage() {
  const router = useRouter();
  const { user, logout } = useAuthContext();

  useEffect(() => {
    if (!user) router.replace('/auth');
  }, [user, router]);

  if (!user) return null;

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.header}>
          <div className={styles.left}>
            {user.avatarUrl && (
              <div className={styles.avatar}>
                <Image src={user.avatarUrl} alt={user.fullName} width={56} height={56} />
              </div>
            )}
            <div>
              <h1 className={styles.title}>Welcome to the Dashboard</h1>
              <p className={styles.subtitle}>{user.fullName} {user.email ? `• ${user.email}` : ''}</p>
            </div>
          </div>
          <div className={styles.actions}>
            <Button onClick={() => { logout(); router.replace('/auth'); }}>خروج</Button>
          </div>
        </div>
        <p className={styles.content}>شما با موفقیت وارد شدید. این صفحه در صورت عدم وجود کاربر ذخیره‌شده، به صورت خودکار به صفحه ورود هدایت می‌شود.</p>
      </div>
    </div>
  );
} 