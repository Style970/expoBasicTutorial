import {Image, StyleSheet, Text, View, Button} from 'react-native';
    import React, { useState } from 'react';
import {Link} from 'expo-router';
import { File } from 'expo-file-system';
import * as DocumentPicker from 'expo-document-picker';

const Home = () => {
  const [uri, setUri]=useState('');
  
  const handelFile = async ()=>{
    
 try {
  const result = await DocumentPicker.getDocumentAsync({copyToCacheDirectory: false});
  if(result.canceled){
  console.log("Select an image : ", result.canceled)
  }else{
    console.log(result.assets[0])
    setUri(result.assets[0].uri);
    
  }
  
 } catch (error) {
  console.error(error);
}
  }
  
  return(
    <View style={{justifyContent:'center', alignItem:'center'}}>
      <Text style={{fontSize:30,}}>Home Page</Text>
      <Button title="select image" onPress={handelFile}/>
      <Image style={{
        width: 200,
      height: 200,
      }}
      source={{
        uri: uri
      }}
      />
    </View>
    );
}

export default Home;
