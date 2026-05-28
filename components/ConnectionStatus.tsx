import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface ConnectionStatusProps {
  isConnected: boolean;
  statusText: string;
}

export default function ConnectionStatus({ isConnected, statusText }: ConnectionStatusProps) {
  return (
    <View style={styles.container}>
      <View style={[styles.indicator, { backgroundColor: isConnected ? '#10B981' : '#EF4444' }]} />
      <Text style={styles.text}>
        {isConnected ? 'LIVE' : 'OFFLINE'} - {statusText}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginBottom: 40,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  indicator: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 10,
  },
  text: {
    color: '#F8FAFC',
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 1,
  }
});
