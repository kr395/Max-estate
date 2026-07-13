import { NativeTabs, Icon, Label } from "expo-router/unstable-native-tabs";
import { VectorIcon } from "expo-router/unstable-native-tabs";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import "@/global.css";

export default function TabLayout() {
  return (
    <NativeTabs>
      <NativeTabs.Trigger name="index">
        <Label>Home</Label>
        <Icon sf="house.fill" androidSrc={<VectorIcon family={MaterialIcons} name="home" />} />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="search">
        <Icon sf="magnifyingglass" androidSrc={<VectorIcon family={MaterialIcons} name="search" />} />
        <Label>Search</Label>
      </NativeTabs.Trigger>
      {/* Create Property */}
      <NativeTabs.Trigger name="save">
        <Icon sf="heart" androidSrc={<VectorIcon family={MaterialIcons} name="favorite" />} />
        <Label>Heart</Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="profile">
        <Icon sf="person" androidSrc={<VectorIcon family={MaterialIcons} name="person" />} />
        <Label>Person</Label>
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
