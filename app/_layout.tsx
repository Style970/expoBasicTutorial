import { Stack } from "expo-router";

export default function RootLayout() {
  return (
  <Stack screenOptions={{
        headerStyle: {
          backgroundColor: '#fff',
        },
        headerTintColor: 'blue',
        headerTitleStyle: {
          fontWeight: '500',
        },
      }}>
    
    {/* isko uncimment karoge to (drawer) comment kar dena */}
    
    <Stack.Screen name='(tab)' options={{headerShown: false}}/>
    
    {/*
    <Stack.Screen name='(drawer)' options={{headerShown: false}}/> */}
        
    <Stack.Screen name='index' options={{title:'Home'}}/>
    <Stack.Screen name='about' />

  </Stack>
  );
}
