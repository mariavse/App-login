import { AuthProvider } from "@/contexts/AuthProvider";
import { Slot } from "expo-router";

export default function App() {
  return (
    <AuthProvider>
      <Slot /> {}
    </AuthProvider>
  );
}