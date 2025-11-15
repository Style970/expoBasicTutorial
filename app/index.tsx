import {Link} from 'expo-router';
import {StyleSheet, Text, View} from 'react-native';

const Index = () => {
  return(
    <View style={{
      backgroundColor: 'skyblue',
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    }}>
      <Text style={{
        fontSize: 30,
        fontWeight: 700,
        color: 'white',
      }}>hello world Root index</Text>
      <Link href='/about'>Go to About</Link>
      
    </View>
    );
};


export default Index;

