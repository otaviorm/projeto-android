// app/(admin)/index.tsx
import { useEffect, useState } from 'react';
import { View, Text, FlatList, Button, Alert } from 'react-native';
import { router } from 'expo-router';
import { supabase } from '../../src/lib/supabase';

type Request = { id: string; employee_id: string; created_at: string; status: string };

export default function AdminHome() {
  const [pending, setPending] = useState<Request[]>([]);
  const [loading, setLoading] = useState(false);

  async function load() {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('requests')
        .select('id, employee_id, created_at, status')
        .eq('status', 'PENDING')
        .order('created_at', { ascending: true });
      if (error) throw error;
      setPending(data ?? []);
    } catch (e: any) {
      Alert.alert('Erro', e?.message ?? 'Falha ao carregar pedidos');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  async function setStatus(id: string, status: 'APPROVED' | 'REJECTED') {
    try {
      const { error } = await supabase.from('requests').update({ status }).eq('id', id);
      if (error) throw error;
      Alert.alert('Ok', `Pedido ${status === 'APPROVED' ? 'aprovado' : 'rejeitado'}.`);
      load();
    } catch (e: any) {
      Alert.alert('Erro', e?.message ?? 'Não foi possível atualizar o pedido');
    }
  }

  async function logout() {
    await supabase.auth.signOut();
    router.replace('/login');
  }

  return (
    <View style={{ flex:1, padding:16, gap:12 }}>
      <Text style={{ fontSize:20, fontWeight:'700' }}>Pedidos pendentes</Text>
      <FlatList
        data={pending}
        refreshing={loading}
        onRefresh={load}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <View style={{ padding:12, borderWidth:1, borderRadius:8, marginBottom:8, gap:6 }}>
            <Text style={{ fontWeight:'600' }}>
              #{item.id.slice(0,8)} • {new Date(item.created_at).toLocaleString()}
            </Text>
            <Text>Employee: {item.employee_id}</Text>
            <View style={{ flexDirection:'row', gap:8 }}>
              <Button title="Aprovar" onPress={() => setStatus(item.id, 'APPROVED')} />
              <Button title="Rejeitar" onPress={() => setStatus(item.id, 'REJECTED')} />
            </View>
          </View>
        )}
        ListEmptyComponent={<Text>Nenhum pedido pendente.</Text>}
      />
      <View style={{ flexDirection:'row', gap:8 }}>
        <Button title="Atualizar" onPress={load} />
        <Button title="Sair" onPress={logout} />
      </View>
    </View>
  );
}
