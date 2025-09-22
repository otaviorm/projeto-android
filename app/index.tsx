import { useEffect } from 'react';
import { supabase } from '../src/lib/supabase';
import { router } from 'expo-router';

export default function Index() {
  useEffect(() => {
    (async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session) router.replace('/role-gate');
      else router.replace('/(auth)/login');
    })();
  }, []);
  return null;
}
