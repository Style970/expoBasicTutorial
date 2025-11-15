import React from 'react';
import { Drawer } from "expo-router/drawer";
import {GestureHandlerRootView} from 'react-native-gesture-handler';

export default function DrawerRootLayout() {
  return (
    <GestureHandlerRootView>
      <Drawer>
        <Drawer.Screen
        name="index"
        options={{
          drawerLabel: 'Home',
          title: 'overview',
        }}
      />
       <Drawer.Screen
        name="about"
        options={{
          drawerLabel: 'About',
          title: ' About overview',
        }}
      />
        </Drawer>
    </GestureHandlerRootView>
  );
}
