// src/pages/hcp/index.tsx
import * as React from 'react';
import { useRouter } from 'next/router';

export default function Hcp() {
  const router = useRouter();

  React.useEffect(() => {
    router.replace('/hcp/home'); // or wherever you want to land
  }, [router]);

  return null;
}
