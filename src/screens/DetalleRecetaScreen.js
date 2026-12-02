import { StyleSheet, Text, View } from 'react-native';

export default function DetalleRecetaScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>DetalleRecetaScreen</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
});
