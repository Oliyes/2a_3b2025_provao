import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput } from 'react-native';

export default function App() {

  const AnaClaraOli = "Ana Clara Oli";
  const terBimestre = "3º bimestre";
  const ano = "2º Ano"

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Prova do 3º Bimestre</Text>
       <TextInput style={styles.input} value={ano} editable={false} />
       <TextInput style={styles.input} value={terBimestre} editable={false} />
      <StatusBar style="auto" />
      <TextInput style={styles.input} value={AnaClaraOli} editable={false} />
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
  input:{
    width: 150 ,
    maxWidth: 300,
    height: 50,
    borderColor: '#FF69B4',
    borderWidth: 2,
    borderRadius: 14,
    paddingHorizontal: 15,
    fontWeight: 'bold',
    textAlign: 'center',
    backgroundColor: '#FFC0CB',
    color: '#C71585', 
    fontSize: 15,
  },
  title:{
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#FF69B4',
  }
});
