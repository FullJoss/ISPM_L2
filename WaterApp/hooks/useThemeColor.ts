import { Colors } from "@/constantes/colors";
import { useColorScheme } from "react-native";

export function useThemeColor() {
  const t = useColorScheme() ?? "light";

  return Colors[t];
}
