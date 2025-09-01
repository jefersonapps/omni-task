import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import { Plus } from "lucide-react-native";
import { TouchableOpacity } from "react-native";

export const NewTaskButton = () => {
  const router = useRouter();
  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push("/modal");
  };

  return (
    <TouchableOpacity
      onPress={handlePress}
      activeOpacity={0.85}
      className="bg-primary absolute -top-6 left-1/2 -translate-x-1/2 rounded-3xl size-16 items-center justify-center shadow-black shadow-md"
    >
      <Plus size={30} color="#fff" />
    </TouchableOpacity>
  );
};
