import {StyleSheet, Alert, Button, Text, View} from 'react-native';

const About = () => {
  return(
    <View style={{
      backgroundColor: 'skyblue',
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
    }}>
      <Text style={{fontSize:30}}>This is Drawer About Page</Text>
    </View>
    );
}

export default About;