import axios from "axios";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Platform, Pressable, ScrollView, Text, TextInput, useWindowDimensions, View } from "react-native";
import { Checkbox } from "react-native-paper";
import Toast from "react-native-toast-message";
import Entypo from 'react-native-vector-icons/Entypo';
import Feather from 'react-native-vector-icons/Feather';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Fontisto from 'react-native-vector-icons/Fontisto';
import FunctionToast from "../src/Toast/Toast.js";


export default function Signup() {
  const route = useRouter()
  const { height, width } = useWindowDimensions()
  const [toggle, setToggel] = useState(false)
  const [toggle1, setToggel1] = useState(false)
  const [check, setCheck] = useState(false)
  const [loader,setLoader] = useState(false)
  const [userData, setUserData] = useState({
    name: "",
    email: "",
    password: "",
    conform_Password: "",
    intervel: false
  });

  // console.log(process.env.EXPO_PUBLIC_URL)


  async function Submint_Form() {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/;

    if (!userData.name.trim()) {
      FunctionToast('error','USERNAME','USERNAME IS REQUIRED','bottom')
      return;
    }
    if (!userData.email.trim()) {
      FunctionToast('error','EMAIL','EMAIL IS REQUIRED','bottom')
      return;
    }
    if (!userData.password.trim() || !userData.conform_Password.trim()) {
      FunctionToast('error','PASSWORD','PASSWORD IS REQUIRED','bottom')
      return;
    }
    if(!usernameRegex.test(userData.name)){
      FunctionToast('error','USERNAME','INVALID USERNAME','bottom')
      return;
    }
    if(!emailRegex.test(userData.email)){
      FunctionToast('error','EMAIL','INVALID EMAIL','bottom')
      return;
    }
    if(!passwordRegex.test(userData.password) || !passwordRegex.test(userData.conform_Password)){
      FunctionToast('error','PASSWORD','INVALID PASSWORD','bottom')
      return;
    }
    if(userData.password !== userData.conform_Password){
      FunctionToast('error','PASSWORD','PASSWORD AND CONFORM PASSWORD DIFFRENT','bottom')
      return;
    }
    if(!check){
      FunctionToast('error','Terms and Conditions','Terms and Conditions Not Checked','bottom')
      return;
    }
    setUserData({...userData , intervel: true})
    try{
      let data = await axios.post(`${process.env.EXPO_PUBLIC_URL}/api/auth/mailExist`, userData);
    }
    catch(error : any){
      // console.log(error)
      FunctionToast('error','Email','Email Already Exist','bottom')
      return;
    }
    route.push({
      pathname: "/OTP",
      params: { userData: JSON.stringify(userData) }
    })
  }


  return (
    <ScrollView
      contentContainerStyle={{
        flex: 1,
        alignItems: "center",
      }}>
      <Toast />
      <View style={{ width: "100%", height: height * 0.1, justifyContent: "center", marginVertical: 5, borderRadius: 10, paddingLeft: 5 }}>
        <Text style={{ fontWeight: "bold", fontSize: 20 }}>𝖢𝗋𝖾𝖺𝗍𝖾 𝖠𝖼𝖼𝗈𝗎𝗇𝗍</Text>
        <Text>𝗌𝗍𝖺𝗋𝗍 𝗒𝗈𝗎𝗋 𝗃𝗈𝗎𝗋𝗇𝖾𝗒 𝗍𝗈𝗐𝖺𝗋𝖽 𝖺 𝗁𝖾𝖺𝗅𝗍𝗁𝗂𝖾𝗋 𝗒𝗈𝗎</Text>
      </View>

      <View style={{ width: "100%", backgroundColor: "", marginVertical: 5, borderRadius: 10, padding: 10 }}>
        {/* TEXT INPUT : Full Name */}
        <Text style={{ fontWeight: "bold", fontSize: 12 }}>𝖥𝗎𝗅𝗅 𝖭𝖺𝗆𝖾</Text>
        <View style={{ width: "100%", backgroundColor: "#57585920", flexDirection: "row", alignItems: "center", paddingHorizontal: 10, paddingVertical: 5, borderRadius: 10, marginVertical: 10, display: "flex" }}>
          <FontAwesome name="user" color="#000" size={20} style={{ opacity: 0.5, marginHorizontal: 10, flexBasis: "7%" }} />
          <TextInput
            placeholder="𝖥𝗎𝗅𝗅 𝖭𝖺𝗆𝖾"
            keyboardType="name-phone-pad"
            style={{ flexBasis: "80%" }}
            value={userData.name || ""}
            onChangeText={(textData) => setUserData({ ...userData, name: textData })}
          />
        </View>

        {/* TEXT INPUT : EMail */}
        <Text style={{ fontWeight: "bold", fontSize: 12 }}>𝖤𝗆𝖺𝗂𝗅</Text>
        <View style={{ width: "100%", backgroundColor: "#57585920", flexDirection: "row", alignItems: "center", paddingHorizontal: 10, paddingVertical: 5, borderRadius: 10, marginVertical: 10, display: "flex" }}>
          <Fontisto name="email" color="#000" size={20} style={{ opacity: 0.5, marginHorizontal: 10, flexBasis: "7%" }} />
          <TextInput
            placeholder="𝗒𝗈𝗎@𝖾𝗑𝖺𝗆𝗉𝗅𝖾.𝖼𝗈𝗆"
            keyboardType="email-address"
            style={{ flexBasis: "80%" }}
            value={userData.email || ""}
            onChangeText={(text) => setUserData({ ...userData, email: text })}
          />
        </View>

        {/* TEXT INPUT : Password */}
        <Text style={{ fontWeight: "bold", fontSize: 12 }}>𝖯𝖺𝗌𝗌𝗐𝗈𝗋𝖽</Text>
        <View style={{ width: "100%", backgroundColor: "#57585920", flexDirection: "row", alignItems: "center", paddingHorizontal: 20, paddingVertical: 5, borderRadius: 10, marginVertical: 10, display: "flex" }}>
          <Feather name="lock" color="#000" size={20} style={{ opacity: 0.5, marginHorizontal: "1%", flexBasis: "10%" }} />
          <TextInput
            placeholder="𝖯𝖺𝗌𝗌𝗐𝗈𝗋𝖽"
            secureTextEntry={toggle ? false : true}
            style={{ flexBasis: "80%" }}
            value={userData.password || ""}
            onChangeText={(text) => setUserData({ ...userData, password: text })}
          />

          <Entypo
            name={toggle ? "eye-with-line" : "eye"}
            color="#000"
            size={24}
            style={{ flexBasis: "10%", opacity: 0.5 }}
            onPress={() => setToggel(!toggle)}
          />
        </View>

        {/* TEXT Input : Conform Password */}
        <Text style={{ fontWeight: "bold", fontSize: 12 }}>𝖢𝗈𝗇𝖿𝗂𝗋𝗆 𝖯𝖺𝗌𝗌𝗐𝗈𝗋𝖽</Text>
        <View style={{ width: "100%", backgroundColor: "#57585920", flexDirection: "row", alignItems: "center", paddingHorizontal: 20, paddingVertical: 5, borderRadius: 10, marginVertical: 10, display: "flex" }}>
          <Feather name="lock" color="#000" size={20} style={{ opacity: 0.5, marginHorizontal: "1%", flexBasis: "10%" }} />
          <TextInput placeholder="𝖢𝗈𝗇𝖿𝗂𝗋𝗆 𝖯𝖺𝗌𝗌𝗐𝗈𝗋𝖽"
            value={userData.conform_Password || ""}
            onChangeText={(text) => setUserData({ ...userData, conform_Password: text })}
            secureTextEntry={toggle1 ? false : true} style={{ flexBasis: "80%" }} />
          <Entypo
            name={toggle1 ? "eye-with-line" : "eye"}
            color="#000"
            size={24}
            style={{ flexBasis: "10%", opacity: 0.5 }}
            onPress={() => setToggel1(!toggle1)}
          />
        </View>
      </View>

      {/* Check box : Terms and conditions */}
      <View style={{ width: "100%", justifyContent: "center", alignItems: "center", marginBottom: 10, borderRadius: 10, paddingLeft: 5, display: "flex", flexDirection: "row", gap: 5 }}>
        <Checkbox
          status={check ? "checked" : "unchecked"}
          onPress={() => setCheck(!check)}
          color="#11ff00"
        />
        <Text style={{ color: "black", marginHorizontal: 0, opacity: 0.5, fontSize: 10 }}>𝖨 𝖺𝗀𝗋𝖾𝖾 𝗍𝗈</Text>
        <Text style={{ color: "#003bfc", marginHorizontal: 0, opacity: 0.5, fontSize: 10 }}>𝖳𝖾𝗋𝗆𝗌 & 𝖢𝗈𝗇𝖽𝗂𝗍𝗂𝗈𝗇𝗌</Text>
        <Text style={{ color: "black", marginHorizontal: 0, opacity: 0.5, fontSize: 10 }}>𝖺𝗇𝖽</Text>
        <Text style={{ color: "#0059ff", marginHorizontal: 0, opacity: 0.5, fontSize: 10 }}>𝖯𝗋𝗂𝗏𝖺𝖼𝗒 𝖯𝗈𝗂𝗅𝖼𝗒</Text>
      </View>

      {/*  */}
      <View style={{ width: "100%", height: height * 0.05, justifyContent: "center", alignItems: "center", marginVertical: 5, paddingHorizontal: 20, backgroundColor: "#00C754", borderRadius: 10 }}>
        <Pressable
          // disabled
          style={({ pressed }) => [
            {
              width: "100%",
              height: "100%",
              justifyContent: "center",
              alignItems: "center"
            },
            pressed && {
              transform: [{ scale: 0.9 }]
            }
          ]}
          onPress={() => { Submint_Form ()}}
        >
          <Text style={{ color: "white" }}>𝖲𝗂𝗀𝗇 𝖴𝗉</Text>
        </Pressable>
      </View>

      <View style={{ width: "100%", justifyContent: "center", alignItems: "center", marginVertical: 5, borderRadius: 10, paddingLeft: 5, display: "flex", flexDirection: "row" }}>
        <View style={{ borderWidth: 1, width: "20%", height: "1%", opacity: 0.2 }} />
        <Text style={{ color: "black", marginHorizontal: 20, opacity: 0.5 }}>𝗈𝗋 𝖼𝗈𝗇𝗍𝗂𝗇𝗎𝖾 𝗐𝗂𝗍𝗁</Text>
        <View style={{ borderWidth: 1, width: "20%", height: "1%", opacity: 0.2 }} />
      </View>

      <View style={{ width: "100%", justifyContent: "center", alignItems: "center", marginVertical: 5, borderRadius: 10, paddingLeft: 5, display: "flex", flexDirection: "row", gap: 30 }}>
        <View style={{ backgroundColor: "#00000010", padding: 10, borderRadius: 15, display: "flex", flexDirection: "row", gap: 10 }} >
          <FontAwesome name="google" color="#0059ff" size={22} />
          <Text>𝗀𝗈𝗈𝗀𝗅𝖾</Text>
        </View>

        {
          Platform.OS === "ios" ? <View style={{ backgroundColor: "#00000010", padding: 10, borderRadius: 15, display: "flex", flexDirection: "row", gap: 10 }} >
            <FontAwesome name="apple" color="#000" size={22} />
            <Text>𝖺𝗉𝗉𝗅𝖾</Text>
          </View> : ""
        }
      </View>

      <View style={{ width: "100%", justifyContent: "center", alignItems: "center", marginVertical: 5, borderRadius: 10, paddingLeft: 5, display: "flex", flexDirection: "row", gap: 3 }}>
        <Text>𝖠𝗅𝗋𝖾𝖺𝖽 𝗁𝖺𝗏𝖾 𝖺𝗇 𝖠𝖼𝖼𝗈𝗎𝗇𝗍 ?</Text><Text
          style={{ color: "#3fdf0e" }} onPress={() => route.replace("/Login")}
        >𝖫𝗈𝗀𝗂𝗇</Text>
      </View>
    </ScrollView>
  );
}
