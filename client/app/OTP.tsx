import FunctionToast from "@/src/Toast/Toast"
import axios from "axios"
import { useLocalSearchParams, useRouter } from "expo-router"
import { useEffect, useState } from "react"
import { Pressable, Text, View } from "react-native"
import { OtpInput } from "react-native-otp-entry"
import Toast from "react-native-toast-message"
import Icon from "react-native-vector-icons/MaterialIcons"
import { storeData } from "../src/async_storage/Async_Storage.js"

export default function OTP() {
  const route = useRouter()
  let { userData } = useLocalSearchParams<{ userData: string }>()
  let parsed = userData ? JSON.parse(userData) : {}
  const [otp, setOtp] = useState(0)
  const [checkOtp , setCheckOtp] = useState(0);
  const [second, setSecond] = useState(0)

  async function sendOtp() {
    try{
      let data = await axios.post(`${process.env.EXPO_PUBLIC_URL}/api/auth/sendmail`,parsed);
      FunctionToast('success',"Otp","Otp send Successfully","bottom")
    }catch(err){
    }
  }

  async function submit(){
    try{
      let verifyOtpData = { email:parsed.email , otp:otp }
      let data = await axios.post(`${process.env.EXPO_PUBLIC_URL}/api/auth/verifyOtp`,verifyOtpData);
      if (data.data.otpVerified){
        FunctionToast('success',"Otp","Otp Verification Complete","bottom")
        setOtp(0)
        let submitData = {
          user_name : parsed.name,
          email : parsed.email,
          password : parsed.password,
          profile_pic : ""
        }
        data = await axios.post(`${process.env.EXPO_PUBLIC_URL}/api/auth/signup`,submitData)
        if (data.status === 201 ){
          await storeData("UserData",data.data.data)
          if(route.canDismiss())
            route.dismissAll(); 
          route.replace("/(user_details)/Details")
        }
      }
    }
    catch(err){
      console.log(err)
    }
  }

  useEffect(() => {
    if (second > 59) return;
    if (second === 0){
      sendOtp();
    }
    let id = setInterval(() => {
      setSecond(s => s + 1);
    }, 1000)
    return () => clearInterval(id)
  }, [second])


  return (
    <View style={{
      display: "flex",
      alignItems: "center",
      height: "100%",
      justifyContent: "center"
    }}>
      <Toast />
      <View
        style={{
          display: "flex",
          gap: 10
        }}
      >
        <View
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 10,
            marginBottom: 10
          }}
        >
          <Icon
            name="security"
            size={50}
            color={"#404040"}
          />
          <Text
            style={{
              fontWeight: "semibold",
              fontSize: 18,
              color: "#37FF00"
            }}
          >Enter Verification Code</Text>
        </View>

        <View
          style={{
            paddingHorizontal: 30,
            paddingVertical: 5
          }}
        >
          <OtpInput
            placeholder="_"
            focusColor={"#00ff1e"}
            onTextChange={(text) => setOtp(Number(text))}
          />
        </View>
        <View
          style={{
            paddingHorizontal: 30
          }}
        >
          {
            second > 59 ? <Pressable onPress={() => {setSecond(0) , sendOtp()}}><Text style={{ color: "#585858", fontWeight: "semibold" }}>Resend otp</Text></Pressable> : <Text style={{ color: "#585858", fontWeight: "semibold" }}>Time : {second}</Text>
          }
        </View>

        <View
          style={{ display: "flex", alignItems: "center" }}
        >
          <Pressable
            style={({ pressed }) => [
              {
                width: 200,
                height: 40,
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: "#22ff12",
                borderRadius: 10
              },
              pressed && {
                transform: [{ scale: 0.9 }]
              }]}
            onPress={() => { submit() }}
          >
            <Text
              style={{
                color: "white"
              }}
            >Submit</Text>
          </Pressable>
        </View>
      </View>
    </View>
  )
}
