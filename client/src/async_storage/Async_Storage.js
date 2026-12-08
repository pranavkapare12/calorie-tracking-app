import AsyncStorage from '@react-native-async-storage/async-storage';

async function storeData(key, value){
    try{
        const jsonValue = JSON.stringify(value);
        await AsyncStorage.setItem(key, jsonValue);
    }catch(e){
        console.log("Error Occur",e)
    }
}

async function getData(key){
    try{
        let value = await AsyncStorage.getItem(key);
        return value != null ? JSON.parse(value) : null;
    }catch(e){
        console.log("Error Occur",e)
    }
}

export { getData, storeData };

