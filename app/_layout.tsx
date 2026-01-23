import { Stack } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { IntakeProvider } from "@/state/IntakeContext";

const RootLayout = () => {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <IntakeProvider>
        <Stack
          screenOptions={{
            headerStyle: { backgroundColor: "#0B1215" },
            headerTintColor: "#E6F1F4",
            headerTitleStyle: { fontWeight: "600" },
          }}
        />
      </IntakeProvider>
    </GestureHandlerRootView>
  );
};

export default RootLayout;
