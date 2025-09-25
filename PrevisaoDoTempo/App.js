import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Button, ActivityIndicator, Alert } from 'react-native';
import axios from 'axios';

export default function App() {
  // Estados para armazenar os dados da aplicação 
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Chave da API da OpenWeatherMap
  const apiKey = 'ae610ad78fa12b985765d89512c89286';

  // Função assíncrona para buscar os dados do tempo
  const getWeatherData = async () => {
    if (city.trim() === '') {
      setError("Por favor, insira o nome de uma cidade.");
      return;
    }

    setLoading(true); // Inicia o estado de carregamento
    setWeatherData(null);
    setError(null);

    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=pt_br`;
      
      // Requisição GET usando axios
      const response = await axios.get(url);
      setWeatherData(response.data);

    } catch (err) {
      // Tratamento de erros
      if (err.response) {
        if (err.response.status === 404) {
          setError("Cidade não encontrada. Verifique o nome e tente novamente."); // [cite: 24]
        } else if (err.response.status === 401) {
          setError("Chave de API inválida. Verifique sua chave."); // [cite: 26]
        } else {
          setError("Ocorreu um erro ao buscar os dados.");
        }
      } else {
        setError("Erro de rede. Verifique sua conexão com a internet."); // [cite: 25]
      }
    } finally {
      setLoading(false); // Finaliza o estado de carregamento
    }
  };

  // Interface construída com componentes do React Native
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Previsão do Tempo</Text>
      
      {/* Campo de entrada para a cidade  */}
      <TextInput
        style={styles.input}
        placeholder="Digite o nome da cidade"
        value={city}
        onChangeText={setCity}
      />
      
      {/* Botão para iniciar a busca */}
      <Button title="Buscar" onPress={getWeatherData} />

      {/* Exibição do estado de carregamento */}
      {loading && <ActivityIndicator size="large" color="#0000ff" style={styles.loader} />}

      {/* Exibição de mensagens de erro */}
      {error && <Text style={styles.errorText}>{error}</Text>}

      {/* Exibição dos dados do tempo  */}
      {weatherData && (
        <View style={styles.weatherContainer}>
          <Text style={styles.weatherCity}>{weatherData.name}</Text>
          <Text style={styles.weatherInfo}>
            Temperatura: {weatherData.main.temp.toFixed(1)}°C
          </Text>
          <Text style={styles.weatherInfo}>
            Umidade: {weatherData.main.humidity}%
          </Text>
           <Text style={styles.weatherInfo}>
            Condição: {weatherData.weather[0].description}
          </Text>
        </View>
      )}
    </View>
  );
}

// Estilos para os componentes
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f4f8',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  input: {
    width: '100%',
    height: 50,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 20,
    backgroundColor: '#fff',
  },
  loader: {
    marginTop: 20,
  },
  errorText: {
    color: 'red',
    marginTop: 20,
    textAlign: 'center',
  },
  weatherContainer: {
    marginTop: 30,
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
    elevation: 3, 
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  weatherCity: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  weatherInfo: {
    fontSize: 18,
    marginTop: 10,
  },
});