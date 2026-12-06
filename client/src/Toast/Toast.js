import Toast from "react-native-toast-message";
function FunctionToast(type,text1,text2,position){
    Toast.show({
        type:type,
        text1:text1,
        text2:text2,
        position:position
    })
}
export default FunctionToast;