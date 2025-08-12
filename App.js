import Home from './app/index';
import { View } from 'react-native';
import { styles } from './app/styles/style';
export default function App() {
  return (
    <View style={styles.body}>
      <Home/>
    </View>
  );
}