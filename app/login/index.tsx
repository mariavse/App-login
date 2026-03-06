

import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "expo-router";
import { Button, Text, View } from "react-native";

export default function Login() {
  const { Login } = useAuth();
  const router = useRouter();

  function handleLogin() {
    Login("allan@email.com");
    router.replace("/(tabs)"); // Substitui a rota para não voltar ao login
  }

  return (

    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Bem-vindo</Text>
      <Button title="Entrar no Sistema" onPress={handleLogin} />
    </View>
  );
}
