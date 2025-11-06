import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons } from '@expo/vector-icons';

export default function DashboardScreen({ navigation }) {
  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#f4f8fc' }} contentContainerStyle={{ padding: 18, paddingTop: 38, paddingBottom: 38 }}>
      {/* Header */}
      <Text style={styles.header}>Bienvenue 👋</Text>
      <Text style={styles.subheader}>Votre tableau de bord</Text>

      {/* Statistiques rapides */}
      <View style={styles.statsRow}>
        <LinearGradient colors={["#b1f5d3", "#2ecc71"]} style={styles.statCard}>
          <MaterialIcons name="check-circle" size={26} color="#fff" style={{ marginBottom: 4 }} />
          <Text style={styles.statNumber}>2</Text>
          <Text style={styles.statLabel}>Absences justifiées</Text>
        </LinearGradient>
        <LinearGradient colors={["#ffe0b2", "#ff9800"]} style={styles.statCard}>
          <MaterialIcons name="hourglass-empty" size={26} color="#fff" style={{ marginBottom: 4 }} />
          <Text style={styles.statNumber}>2</Text>
          <Text style={styles.statLabel}>En attente</Text>
        </LinearGradient>
        <LinearGradient colors={["#ffd6d6", "#e74c3c"]} style={styles.statCard}>
          <MaterialIcons name="cancel" size={26} color="#fff" style={{ marginBottom: 4 }} />
          <Text style={styles.statNumber}>1</Text>
          <Text style={styles.statLabel}>Non justifiées</Text>
        </LinearGradient>
      </View>

      {/* Navigation cards */}
      <View style={{ marginTop: 32 }}>
        <TouchableOpacity style={styles.navCard} onPress={() => navigation?.navigate?.('Absence') }>
          <MaterialIcons name="event-busy" size={28} color="#3a4a5a" style={{ marginRight: 14, opacity: 0.85 }} />
          <View>
            <Text style={styles.navTitle}>Absences</Text>
            <Text style={styles.navDesc}>Voir et justifier les absences</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navCard} onPress={() => navigation?.navigate?.('EmploiScreen') }>
          <MaterialIcons name="calendar-today" size={28} color="#3a4a5a" style={{ marginRight: 14, opacity: 0.85 }} />
          <View>
            <Text style={styles.navTitle}>Emploi du Temps</Text>
            <Text style={styles.navDesc}>Consulter votre planning</Text>
          </View>
        </TouchableOpacity>
        {/* Ajoute d'autres cards si besoin */}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  header: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#2d3a4a',
    marginBottom: 2,
    letterSpacing: 0.5,
    alignSelf: 'center',
  },
  subheader: {
    fontSize: 15,
    color: '#7b8ca6',
    alignSelf: 'center',
    marginBottom: 22,
    fontWeight: '600',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  statCard: {
    flex: 1,
    marginHorizontal: 4,
    borderRadius: 18,
    paddingVertical: 18,
    alignItems: 'center',
    shadowColor: '#b8c6db',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.10,
    shadowRadius: 7,
    elevation: 2,
  },
  statNumber: {
    fontWeight: 'bold',
    fontSize: 22,
    color: '#fff',
    marginBottom: 2,
  },
  statLabel: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 13,
    opacity: 0.85,
    textAlign: 'center',
  },
  navCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 15,
    paddingVertical: 18,
    paddingHorizontal: 15,
    marginBottom: 14,
    shadowColor: '#b8c6db',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 7,
    elevation: 1,
  },
  navTitle: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#2d3a4a',
    marginBottom: 2,
  },
  navDesc: {
    fontSize: 13,
    color: '#a7b6c8',
    fontWeight: '600',
  },
});
