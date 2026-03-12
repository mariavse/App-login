import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Button, Text, TextInput, View } from "react-native";

export default function Login() {
  const { login } = useAuth();
  const router = useRouter();
  const [name, setName] = useState("")

  function handleLogin() {
    login(name);
    router.replace("/(tabs)");
  }

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Qual seu nome</Text>
      <TextInput 
        value={name} onChangeText={setName} style={{borderWidth: 1, padding: 8, marginVertical: 10, width: 200}}/>
      <Button title="Entrar no Sistema" onPress={handleLogin} />
    </View>
  );
}
