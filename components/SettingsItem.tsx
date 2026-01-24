import AppText from "@/components/AppText";
import { Pressable, StyleSheet } from "react-native";

type SettingsItemProps = {
  title: string;
  onPress: () => void;
};

export default function SettingsItem({ title, onPress }: SettingsItemProps) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [
        styles.item, 
        pressed && styles.pressed
    ]}>
        <AppText variant="body">{title}</AppText>
        <AppText variant="body" style={styles.arrow}>
           › 
        </AppText>
    </Pressable>
    );
}

const styles = StyleSheet.create({
  item: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  pressed: { 
    opacity: 0.5,
  }, 
  arrow: {
    fontSize: 18,
    opacity: 0.4,
  },
});