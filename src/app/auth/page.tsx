'use client';
import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import Input from '@/components/common/Input/Input';
import Button from '@/components/common/Button/Button';
import { iranMobileSchema } from '@/lib/validation/schema';
import { fetchRandomUser } from '@/lib/api/randomUser';
import { useAuthContext } from '@/context/AuthContext';
import styles from './Auth.module.scss';

export default function AuthPage() {
  const router = useRouter();
  const { login, user } = useAuthContext();
  const [phone, setPhone] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) router.replace('/dashboard');
  }, [user, router]);

  const isValid = useMemo(() => /^09\d{9}$/.test(phone.trim()), [phone]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = iranMobileSchema.safeParse({ phone });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? 'ورودی نامعتبر');
      return;
    }
    setError(null);
    setLoading(true);
    try {
      const user = await fetchRandomUser();
      login(user);
      router.push('/dashboard');
    } catch (err) {
      setError('خطا در برقراری ارتباط با سرور');
    } finally {
      setLoading(false);
    }
  }

  if (user) return null;

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.title}>ورود</h1>
        <form onSubmit={onSubmit} className={styles.form}>
          <Input
            label="شماره موبایل"
            inputMode="numeric"
            maxLength={11}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="مثال: 09123456789"
            error={error ?? undefined}
          />
          <p className={styles.helper}>شماره باید ۱۱ رقم و با ۰۹ شروع شود</p>
          <Button type="submit" loading={loading} disabled={!isValid || loading}>ورود</Button>
        </form>
      </div>
    </div>
  );
} 