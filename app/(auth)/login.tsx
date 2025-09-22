import { useState } from 'react';
import { View, Text, TextInput, Button, Alert } from 'react-native';
import { supabase } from '../../src/lib/supabase';
import { router, Href } from 'expo-router';

export default function Login() {
  const [email, setEmail] = useState('admin@teste.com');
  const [password, setPassword] = useState('123456');

  async function handleSignIn() {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return Alert.alert('Erro', error.message);
    router.replace('/role-gate' as Href);
  }

  async function handleSignUp() {
    const { error } = await supabase.auth.signUp({ email, password });
    if (error) return Alert.alert('Erro', error.message);
    Alert.alert('Cadastro', 'Conta criada. Faça login.');
  }

  return (
    <View style={{ padding: 16, gap: 12 }}>
      <Text style={{ fontSize: 22, fontWeight: '600' }}>Entrar</Text>
      <TextInput placeholder="email" value={email} onChangeText={setEmail} autoCapitalize="none"
        style={{ borderWidth:1, padding:10, borderRadius:6 }} />
      <TextInput placeholder="senha" value={password} onChangeText={setPassword} secureTextEntry
        style={{ borderWidth:1, padding:10, borderRadius:6 }} />
      <Button title="Entrar" onPress={handleSignIn} />
      <Button title="Criar conta" onPress={handleSignUp} />
    </View>
  );
}
