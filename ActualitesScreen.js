import React from 'react';
import DashboardScreen from './DashboardScreen';
import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons } from '@expo/vector-icons';


const news = [
  {
    title: "Journée portes ouvertes",
    date: "24 Mai 2025",
    description: "Venez découvrir notre établissement, rencontrer les enseignants et participer à des ateliers interactifs.",
    image: null,
    icon: 'event-available',
  },
  {
    title: "Nouveau module : Intelligence Artificielle",
    date: "22 Mai 2025",
    description: "Lancement du nouveau module IA pour les étudiants de 3ème année.",
    image: null,
    icon: 'auto-awesome',
  },
  {
    title: "Vacances d'été",
    date: "15 Juin 2025",
    description: "Les vacances d'été débuteront le 15 juin. Bonnes vacances à tous !",
    image: null,
    icon: 'beach-access',
  },
];

export default function ActualitesScreen({ navigation }) {
  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#f4f8fc' }} contentContainerStyle={{ padding: 0, paddingTop: 0, paddingBottom: 38 }}>
      <View style={{ marginBottom: 16 }}>
        <DashboardScreen navigation={navigation} />
      </View>

      <View style={{ paddingHorizontal: 18 }}>
        <Text style={styles.header}>Actualités</Text>
        <Text style={styles.subheader}>Les dernières nouvelles de l'établissement</Text>
        {news.map((item, idx) => (
          <LinearGradient
            key={idx}
            colors={["#e3eefe", "#fafdff"]}
            start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
            style={styles.newsCard}
          >
            <View style={styles.newsHeader}>
              <MaterialIcons name={item.icon} size={24} color="#2d3a4a" style={{ marginRight: 12, opacity: 0.85 }} />
              <View>
                <Text style={styles.newsTitle}>{item.title}</Text>
                <Text style={styles.newsDate}>{item.date}</Text>
              </View>
            </View>
            <Text style={styles.newsDesc}>{item.description}</Text>
          </LinearGradient>
        ))}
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
  newsCard: {
    borderRadius: 18,
    paddingVertical: 18,
    paddingHorizontal: 16,
    marginBottom: 18,
    shadowColor: '#b8c6db',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.10,
    shadowRadius: 7,
    elevation: 2,
  },
  newsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  newsTitle: {
    fontWeight: 'bold',
    fontSize: 17,
    color: '#2d3a4a',
    marginBottom: 1,
  },
  newsDate: {
    fontSize: 13,
    color: '#ff9800',
    fontWeight: '600',
    marginBottom: 3,
  },
  newsDesc: {
    fontSize: 14,
    color: '#3a4a5a',
    fontWeight: '500',
    opacity: 0.85,
    marginTop: 3,
  },
});
