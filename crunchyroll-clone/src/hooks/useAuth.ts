import { useSession } from 'next-auth/react';
import { Role } from '@prisma/client';

export function useAuth() {
  const { data: session, status } = useSession();

  return {
    user: session?.user,
    isLoading: status === 'loading',
    isAuthenticated: status === 'authenticated',
    isAdmin: session?.user?.role === 'ADMIN' || session?.user?.role === 'SUPERADMIN',
    isSuperAdmin: session?.user?.role === 'SUPERADMIN',
    hasRole: (roles: Role[]) => roles.includes(session?.user?.role as Role),
  };
}
