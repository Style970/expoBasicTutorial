import {StyleSheet, Alert, Button, Text, View} from 'react-native';
import {Link, useRouter} from 'expo-router';

const About = () => {
  const router = useRouter();
  
  return(
    <View style={{
      backgroundColor: 'skyblue',
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
    }}>
      <Text style={{fontSize:30}}>About Page</Text>
      <Button
  title="Click me"
  color="#841584"
  onPress={() => Alert.alert('Button with adjusted color pressed')}
/>
  <Button title="Go to About" onPress={() => router.navigate('/profile')} />
  
    </View>
    );
}

export default About;