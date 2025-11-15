import {Link} from 'expo-router';
import {StyleSheet, Text, View} from 'react-native';

const Home = () => {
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
      }}>Drawer home page</Text>
      
    </View>
    );
};


export default Home;

