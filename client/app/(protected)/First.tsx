import { Pressable, Text, View } from "react-native";
import { getData } from "../../src/async_storage/Async_Storage.js";

export default function First() {

  async function getUserData(){
    let data = await getData("UserData")
    console.log(data)
  }

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Pressable
      onPress={getUserData}
      >
        <Text> Get Storage Value </Text>
      </Pressable>
    </View>
  );
}
