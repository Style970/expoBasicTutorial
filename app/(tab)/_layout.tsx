import React from 'react';
import { Tabs, Icon } from "expo-router";
import {FontAwesome, AntDesign} from '@expo/vector-icons';
import {StyleSheet, Text, View} from 'react-native';

export default function TabRootLayout() {
  return (
    <Tabs>
      <Tabs.Screen name='index' options={{
      title: 'Home',
      tabBarIcon: ({ color }) => <FontAwesome size={28} name="home" color={color} />,}}/>
      
      <Tabs.Screen name='profile' options={{
        title: 'Profile',
        tabBarIcon: ({color,size})=>{
          return(
          <View style={{
            width: 50,
            height: 50,
            backgroundColor: 'red',
            borderRadius: 50,
            marginBottom: 20,
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <FontAwesome name='user' color={'white'} size={25}/>
          </View>
          );
        }
      }}/>
      
      <Tabs.Screen name='about' options={{tabBarIcon: ({ color }) => <AntDesign size={28} name="contacts" color={color} />,}} />
      
    </Tabs>
  );
}
