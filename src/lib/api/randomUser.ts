import { ApiUser, AuthUser } from '@/types/user';

export async function fetchRandomUser(): Promise<AuthUser> {
  const res = await fetch('https://randomuser.me/api/?results=1&nat=us', {
    method: 'GET',
    cache: 'no-store'
  });
  if (!res.ok) throw new Error('Network error');
  const data = await res.json();
  const user: ApiUser = data.results[0];
  return {
    fullName: `${user.name.first} ${user.name.last}`,
    email: user.email,
    avatarUrl: user.picture?.thumbnail
  };
} 