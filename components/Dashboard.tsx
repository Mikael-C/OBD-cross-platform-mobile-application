import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

interface CircularGaugeProps {
  value: number;
  maxValue: number;
  label: string;
  unit: string;
  color: string;
}

const CircularGauge: React.FC<CircularGaugeProps> = ({ value, maxValue, label, unit, color }) => {
  const percentage = Math.min(value / maxValue, 1);
  const rotation = -135 + (270 * percentage); // -135 to 135 degrees

  return (
    <View style={styles.gaugeContainer}>
      <View style={[styles.gaugeRing, { borderColor: 'rgba(255,255,255,0.05)' }]} />
      <View style={[
        styles.gaugeRing, 
        { 
          borderColor: color, 
          borderLeftColor: 'transparent',
          borderBottomColor: 'transparent',
          transform: [{ rotate: '45deg' }, { rotate: `${rotation}deg` }] 
        }
      ]} />
      <View style={styles.gaugeInner}>
        <Text style={[styles.gaugeValue, { color: color }]}>{Math.round(value)}</Text>
        <Text style={styles.gaugeUnit}>{unit}</Text>
      </View>
      <Text style={styles.gaugeLabel}>{label}</Text>
    </View>
  );
};

export interface VehicleData {
  rpm: number;
  speed: number;
  engine_load: number;
  coolant_temp: number;
  status?: string;
}

interface DashboardProps {
  data: VehicleData;
}

export default function Dashboard({ data }: DashboardProps) {
  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <CircularGauge 
          value={data.speed} 
          maxValue={200} 
          label="SPEED" 
          unit="km/h" 
          color="#38BDF8" // light blue
        />
        <CircularGauge 
          value={data.rpm} 
          maxValue={8000} 
          label="RPM" 
          unit="rev/min" 
          color="#F43F5E" // rose/red
        />
      </View>
      
      <View style={styles.bottomRow}>
        <View style={styles.dataCard}>
          <Text style={styles.cardLabel}>ENGINE LOAD</Text>
          <Text style={styles.cardValue}>{Math.round(data.engine_load)}<Text style={styles.cardUnit}>%</Text></Text>
        </View>
        <View style={styles.dataCard}>
          <Text style={styles.cardLabel}>COOLANT</Text>
          <Text style={styles.cardValue}>{Math.round(data.coolant_temp)}<Text style={styles.cardUnit}>°C</Text></Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginBottom: 60,
  },
  gaugeContainer: {
    alignItems: 'center',
    position: 'relative',
    width: 150,
    height: 150,
  },
  gaugeRing: {
    position: 'absolute',
    width: 150,
    height: 150,
    borderRadius: 75,
    borderWidth: 15,
    // Hack to create a semi-circle gauge in pure RN View
    borderBottomColor: 'transparent',
    borderLeftColor: 'transparent',
    transform: [{ rotate: '-135deg' }],
  },
  gaugeInner: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  gaugeValue: {
    fontSize: 36,
    fontWeight: 'bold',
    fontVariant: ['tabular-nums'],
  },
  gaugeUnit: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: -5,
  },
  gaugeLabel: {
    position: 'absolute',
    bottom: -20,
    fontSize: 14,
    color: '#CBD5E1',
    fontWeight: '600',
    letterSpacing: 2,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '90%',
  },
  dataCard: {
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderRadius: 20,
    padding: 20,
    width: '47%',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
  },
  cardLabel: {
    color: '#94A3B8',
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 1,
    marginBottom: 10,
  },
  cardValue: {
    color: '#F8FAFC',
    fontSize: 32,
    fontWeight: 'bold',
    fontVariant: ['tabular-nums'],
  },
  cardUnit: {
    fontSize: 16,
    color: '#64748B',
  }
});
