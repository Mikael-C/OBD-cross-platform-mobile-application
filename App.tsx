import React, { useState, useEffect } from 'react';
import { StyleSheet, View, StatusBar, SafeAreaView } from 'react-native';
import Dashboard, { VehicleData } from './components/Dashboard';
import ConnectionStatus from './components/ConnectionStatus';

const WS_URL = 'ws://10.11.219.22:8765'; // Changed from 127.0.0.1 to local IP

export default function App() {
  const [isConnected, setIsConnected] = useState<boolean>(false);
  const [vehicleData, setVehicleData] = useState<VehicleData>({
    rpm: 0,
    speed: 0,
    engine_load: 0,
    coolant_temp: 0,
    status: 'Disconnected'
  });

  useEffect(() => {
    let ws: WebSocket | null = null;
    let reconnectInterval: ReturnType<typeof setTimeout>;

    const connect = () => {
      ws = new WebSocket(WS_URL);

      ws.onopen = () => {
        setIsConnected(true);
        console.log('Connected to OBD pipeline');
      };

      ws.onmessage = (e) => {
        try {
          const data = JSON.parse(e.data) as VehicleData;
          setVehicleData(data);
        } catch (err) {
          console.error("Failed to parse data", err);
        }
      };

      ws.onerror = (e) => {
        console.log('WebSocket error', (e as any).message);
      };

      ws.onclose = () => {
        setIsConnected(false);
        setVehicleData(prev => ({ ...prev, status: 'Disconnected' }));
        console.log('Disconnected from OBD pipeline');
        // Try to reconnect every 3 seconds
        reconnectInterval = setTimeout(connect, 3000);
      };
    };

    connect();

    return () => {
      if (ws) ws.close();
      clearTimeout(reconnectInterval);
    };
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.content}>
        <ConnectionStatus isConnected={isConnected} statusText={vehicleData.status || ''} />
        <Dashboard data={vehicleData} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A', // Dark sleek background (Tailwind slate-900)
  },
  content: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  }
});
