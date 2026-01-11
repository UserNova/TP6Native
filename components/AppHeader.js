import { StyleSheet, Text, View } from 'react-native';

export default function AppHeader() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Restaurant UserNova</Text>
      <Text style={styles.subtitle}>Fresh & Delicious</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#320808',
    paddingTop: 50,
    paddingBottom: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  title: {
    textAlign: 'center',
    fontSize: 30,
    fontWeight: 'bold',
    color: 'white',
  },
  subtitle: {
    textAlign: 'center',
    fontSize: 14,
    color: '#ffffff',
    marginTop: 4,
  },
});
