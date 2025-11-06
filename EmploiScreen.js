import React, { useRef, useState } from 'react';
import { View, Text, ScrollView, StyleSheet, Dimensions, Pressable, Alert, TouchableOpacity, Platform, Share, SafeAreaView, StatusBar } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons } from '@expo/vector-icons';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';

const DAYS = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];
const TIMES = [
  { label: '08:00 - 10:00', key: '08-10' },
  { label: '10:00 - 12:00', key: '10-12' },
  { label: '13:00 - 15:00', key: '13-15' },
  { label: '15:00 - 17:00', key: '15-17' },
];

// Timetable data for demo (each entry: { subject, location, color })
const timetable = {
  'Lundi': {
    '08-10': { subject: 'Algorithmique', location: 'Salle 101', color: '#5a6cf3' },
    '10-12': { subject: 'Web Development', location: 'Room 101', color: '#5a6cf3' },
    '13-15': { subject: 'Cloud Computing', location: 'Room 202', color: '#1e88e5' },
    '15-17': { subject: 'Projet Tuteuré', location: 'Lab 3', color: '#f44336' },
  },
  'Mardi': {
    '08-10': { subject: 'Base de Données', location: 'Salle 105', color: '#ff7043' },
    '10-12': { subject: 'Cybersecurity Essentials', location: 'Lab 4', color: '#26a69a' },
    '13-15': { subject: 'Anglais Technique', location: 'Salle 201', color: '#ab47bc' },
    '15-17': { subject: 'Mathématiques', location: 'Amphi A', color: '#ffa726' },
  },
  'Mercredi': {
    '08-10': { subject: 'Gestion de Projet', location: 'Salle 202', color: '#7cb342' },
    '10-12': { subject: 'Mobile App Development', location: 'Lab 2', color: '#ef5350' },
    '13-15': { subject: 'Cloud Computing', location: 'Room 202', color: '#1e88e5' },
    '15-17': { subject: 'Communication', location: 'Salle 105', color: '#9c27b0' },
  },
  'Jeudi': {
    '08-10': { subject: 'Intelligence Artificielle', location: 'Lab 1', color: '#673ab7' },
    '10-12': { subject: 'Cybersecurity Essentials', location: 'Lab 4', color: '#26a69a' },
    '13-15': { subject: 'UI/UX Design', location: 'Design Studio', color: '#7c4dff' },
    '15-17': { subject: 'Réseaux', location: 'Salle 103', color: '#00897b' },
  },
  'Vendredi': {
    '08-10': { subject: 'Big Data', location: 'Lab 5', color: '#0097a7' },
    '10-12': { subject: 'Data Science Fundamentals', location: 'Lab 3', color: '#43a047' },
    '13-15': { subject: 'Droit Informatique', location: 'Amphi B', color: '#e53935' },
    '15-17': { subject: 'Projet Personnel', location: 'Salle 204', color: '#8d6e63' },
  },
  'Samedi': {
    '08-10': { subject: 'Workshop Pratique', location: 'Labo 5', color: '#ff9800' },
    '10-12': { subject: 'Conférence Tech', location: 'Amphi C', color: '#3949ab' },
  },
};

export default function EmploiScreen({ navigation }) {
  const statusBarHeight = Platform.OS === 'android' ? StatusBar.currentHeight : 0;
  // Générer le contenu HTML pour le PDF de l'emploi du temps
  const generateHTML = () => {
    // Créer les colonnes d'heures
    let timeColumns = '';
    TIMES.forEach(time => {
      timeColumns += `<th style="padding: 10px; background-color: #f0f3fa; color: #2563eb; font-weight: bold;">${time.label}</th>`;
    });

    // Créer les lignes pour chaque jour
    let tableRows = '';
    DAYS.forEach(day => {
      let row = `<tr><td style="padding: 10px; background-color: #fafdff; color: #2563eb; font-weight: bold; border-right: 2px solid #e0e6ed;">${day}</td>`;
      
      // Ajouter les cellules pour chaque heure
      TIMES.forEach(time => {
        const entry = timetable[day]?.[time.key];
        if (entry) {
          row += `
            <td style="padding: 8px; text-align: center;">
              <div style="background-color: ${entry.color}; color: white; padding: 10px; border-radius: 8px; margin: 0 auto;">
                <div style="font-weight: bold;">${entry.subject}</div>
                <div style="font-size: 12px; margin-top: 4px;">${entry.location}</div>
              </div>
            </td>
          `;
        } else {
          row += `<td style="padding: 8px;"></td>`;
        }
      });
      
      row += '</tr>';
      tableRows += row;
    });

    // Construire le HTML complet
    return `
      <!DOCTYPE html>
      <html>
        <head>
          <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, minimum-scale=1.0, user-scalable=no" />
          <style>
            body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; margin: 20px; }
            h1 { color: #2563eb; text-align: center; margin-bottom: 20px; }
            table { width: 100%; border-collapse: collapse; }
            table, th, td { border: 1px solid #e0e6ed; }
            th, td { padding: 10px; text-align: center; }
            .date { text-align: center; color: #7b8ca6; margin-bottom: 20px; }
          </style>
        </head>
        <body>
          <h1>Emploi du Temps</h1>
          <div class="date">Généré le ${new Date().toLocaleDateString()}</div>
          <table>
            <tr>
              <th style="padding: 10px; background-color: #f0f3fa; color: #2563eb;">Jour / Heure</th>
              ${timeColumns}
            </tr>
            ${tableRows}
          </table>
        </body>
      </html>
    `;
  };

  // Fonction pour créer et partager le PDF
  const downloadTimetablePDF = async () => {
    try {
      // Créer un nom de fichier avec la date actuelle
      const date = new Date();
      const fileName = `Emploi_du_temps_${date.getDate()}-${date.getMonth()+1}-${date.getFullYear()}`;
      
      Alert.alert(
        "Générer un PDF", 
        "Voulez-vous générer l'emploi du temps au format PDF ?",
        [
          { text: "Annuler", style: "cancel" },
          { 
            text: "Générer", 
            onPress: async () => {
              try {
                // Afficher un indicateur de chargement
                Alert.alert("Génération en cours", "Veuillez patienter...");
                
                // Générer le PDF avec expo-print
                const html = generateHTML();
                const { uri } = await Print.printToFileAsync({ html });
                
                // Vérifier si le partage est disponible
                if (Platform.OS === 'ios') {
                  await Sharing.shareAsync(uri);
                  Alert.alert("Succès", "Le PDF a été généré et partagé avec succès!");
                } else {
                  // Pour Android, ouvrir le PDF directement
                  await Sharing.shareAsync(uri, { UTI: '.pdf', mimeType: 'application/pdf' });
                  Alert.alert("Succès", "Le PDF a été généré et partagé avec succès!");
                }
              } catch (error) {
                Alert.alert("Erreur", "Impossible de générer le PDF: " + error.message);
              }
            } 
          }
        ]
      );
    } catch (error) {
      Alert.alert("Erreur", "Impossible de générer le PDF: " + error.message);
    }
  };
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent={true} />
      <View style={styles.container}>
        {/* Gradient Header */}
        <LinearGradient colors={["#4f8cff", "#7c4dff"]} style={styles.bannerHeader} start={{x:0, y:0}} end={{x:1, y:1}}>
          <View style={styles.headerSpacer} />
          <View style={styles.headerContainer}>
            {/* Menu Button */}
            <TouchableOpacity 
              style={styles.menuButton}
              onPress={() => navigation.openDrawer()}
              activeOpacity={0.7}
            >
              <MaterialIcons name="menu" size={28} color="#fff" />
            </TouchableOpacity>
            
            <View style={styles.headerContent}>
              <MaterialIcons name="calendar-today" size={22} color="#fff" style={{ marginRight: 8 }} />
              <Text style={styles.bannerHeaderText}>Emploi du Temps</Text>
            </View>
          </View>
        </LinearGradient>
        
        {/* Espace supplémentaire en haut */}
        <View style={styles.topSpace} />
        
        <View style={styles.scrollContainer}>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={true} 
            contentContainerStyle={{ paddingRight: 10 }}
            persistentScrollbar={true}
          >
            <ScrollView 
              nestedScrollEnabled={true} 
              showsVerticalScrollIndicator={true}
              persistentScrollbar={true}
            >
              <View style={styles.gridWrapper}>
            {/* Header Row avec les heures */}
            <View style={styles.gridRow}>
              <View style={[styles.gridCell, styles.cornerCell, styles.headerBorder, styles.strictCell]}>
                <Text style={styles.cornerText}>Jour / Heure</Text>
              </View>
              {TIMES.map(time => (
                <View key={time.key} style={[styles.gridCell, styles.timeHeaderCell, styles.headerBorder, styles.strictCell]}>
                  <Text style={styles.timeHeaderText}>{time.label}</Text>
                </View>
              ))}
            </View>
            {/* Lignes des jours */}
            {DAYS.map(day => (
              <View key={day} style={styles.gridRow}>
                {/* Cellule du jour */}
                <View style={[styles.gridCell, styles.dayCell, styles.cellBorder, styles.strictCell]}>
                  <Text style={styles.dayText}>{day}</Text>
                </View>
                {/* Cellules des cours */}
                {TIMES.map(time => {
                  const entry = timetable[day]?.[time.key];
                  return (
                    <View key={day + time.key} style={[styles.gridCell, styles.courseCellBase, styles.cellBorder, styles.strictCell]}>
                      {entry ? (
                        <Pressable
                          style={({ pressed }) => [
                            styles.courseCard,
                            { backgroundColor: entry.color + 'cc', borderLeftColor: entry.color, borderLeftWidth: 6 },
                            pressed && { transform: [{ scale: 0.97 }], shadowOpacity: 0.18, shadowRadius: 14 },
                          ]}
                          android_ripple={{ color: '#fff', borderless: false }}
                        >
                          <Text style={styles.courseSubject} numberOfLines={1} ellipsizeMode="tail">{entry.subject}</Text>
                          <View style={styles.courseMetaRow}>
                            <MaterialIcons name="location-on" size={16} color="#fff" style={{ opacity: 0.8, marginRight: 2 }} />
                            <Text style={styles.courseLocation} numberOfLines={1} ellipsizeMode="tail">{entry.location}</Text>
                          </View>
                          <Text style={styles.courseTime}>{time.label}</Text>
                        </Pressable>
                      ) : (
                        <View style={styles.emptyCell} />
                      )}
                    </View>
                  );
                })}
              </View>
            ))}
              </View>
            </ScrollView>
          </ScrollView>
        </View>
        
        {/* Bouton de téléchargement PDF */}
        <View style={styles.downloadButtonContainer}>
          <TouchableOpacity 
            style={styles.downloadButton}
            onPress={downloadTimetablePDF}
            activeOpacity={0.7}
          >
            <LinearGradient 
              colors={["#4f8cff", "#2563eb"]} 
              style={styles.downloadGradient}
              start={{x: 0, y: 0}} 
              end={{x: 1, y: 1}}
            >
              <MaterialIcons name="picture-as-pdf" size={18} color="#fff" style={{marginRight: 6}} />
              <Text style={styles.downloadText}>Télécharger en PDF</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f8fc',
  },
  safeArea: {
    flex: 1,
    backgroundColor: '#f4f8fc',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  bannerHeader: { 
    backgroundColor: '#2563eb',
    paddingTop: 0,
    paddingBottom: 8,
    alignItems: 'center',
    justifyContent: 'flex-end',
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    shadowColor: '#2563eb',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
    marginBottom: 0,
    height: 56,
  },
  headerSpacer: {
    height: 0,
  },
  headerContainer: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuButton: {
    position: 'absolute',
    left: 16,
    padding: 8,
    borderRadius: 8,
    zIndex: 10,
  },
  topSpace: {
    height: 10,
    backgroundColor: 'transparent',
  },
  bannerHeaderText: {
    color: '#fff',
    paddingTop: 20,
    paddingBottom: 11,
    fontSize: 20,
    fontWeight: 'bold',
    letterSpacing: 0.8,
    marginTop: -10,
  },
  scrollContainer: {
    flex: 1,
    marginHorizontal: 0,
    marginBottom: 10,
    borderRadius: 0,
    shadowColor: '#b8c6db',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 1,
    backgroundColor: '#fff',
  },
  gridWrapper: {
    backgroundColor: '#fff',
    borderRadius: 0,
    padding: 0,
    marginBottom: 10,
    backgroundColor: '#f8fafd',
  },
  gridRow: {
    flexDirection: 'row',
    alignItems: 'stretch',
    minHeight: 72,
    borderBottomWidth: 0.5,
    borderColor: '#e0e6ed',
  },
  gridCell: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f8fafc',
    borderRadius: 0,
    overflow: 'hidden',
    padding: 0,
  },
  strictCell: {
    minWidth: 120,
    maxWidth: 120,
    minHeight: 80,
    maxHeight: 80,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 0,
    margin: 0,
  }, 
  headerBorder: {
    borderWidth: 1,
    borderColor: '#e0e6ed',
    backgroundColor: '#f0f3fa',
    borderTopLeftRadius: 0,
    borderTopRightRadius: 0,
    borderBottomWidth: 1,
  },
  cellBorder: {
    borderWidth: 0.5,
    borderColor: '#e0e6ed',
    backgroundColor: '#fff',
    borderRadius: 0,
  }, 
  timeHeaderText: {
    fontWeight: 'bold',
    fontSize: 15,
    color: '#2563eb',
    letterSpacing: 0.5,
    textAlign: 'center',
  },
  cornerCell: {
    backgroundColor: '#f0f3fa',
    minWidth: 120,
    maxWidth: 120,
    minHeight: 80,
    maxHeight: 80,
    borderTopLeftRadius: 0,
    borderBottomLeftRadius: 0,
    borderRightWidth: 1,
    borderBottomWidth: 1,
  },
  cornerText: {
    fontWeight: 'bold',
    fontSize: 14,
    color: '#2563eb',
    letterSpacing: 0.5,
    textAlign: 'center',
  },
  dayCell: {
    backgroundColor: '#fafdff',
    borderRightWidth: 2,
    borderColor: '#e0e6ed',
    minWidth: 120,
    maxWidth: 120,
    borderRadius: 0,
  },
  dayText: {
    fontWeight: 'bold',
    fontSize: 15,
    color: '#2563eb',
    letterSpacing: 0.5,
    textAlign: 'center',
  },
  courseCellBase: {
    backgroundColor: '#f8fafc',
    borderRadius: 0,
    minHeight: 80,
    minWidth: 120,
    maxWidth: 120,
    justifyContent: 'center',
    alignItems: 'center',
  },
  courseCard: {
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 6,
    minWidth: 100,
    minHeight: 60,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#222',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 5,
    elevation: 1,
    backgroundColor: 'rgba(90,108,243,0.85)',
    borderLeftWidth: 4,
    borderLeftColor: '#fff',
    width: '94%',
    alignSelf: 'center',
    margin: 0,
  }, 
  courseSubject: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 3,
  },
  courseLocation: {
    color: '#fff',
    fontSize: 12,
    opacity: 0.9,
    textAlign: 'center',
  },
  courseMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 1,
    width: '100%',
  },
  courseTime: {
    fontSize: 11,
    color: '#e3eefe',
    fontWeight: '400',
    opacity: 0.92,
    marginTop: 0,
    letterSpacing: 0.2,
    textAlign: 'center',
  },
  emptyCell: {
    flex: 1,
    width: '100%',
    height: '100%',
    backgroundColor: '#f8fafc',
  },
  downloadButtonContainer: {
    position: 'absolute',
    marginBottom: 24,
    bottom: 20,
    right: 20,
    zIndex: 10,
    elevation: 5,
  },
  downloadButton: {
    borderRadius: 4,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#4f8cff',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  downloadGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 4,
  },
  downloadText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
    letterSpacing: 0.3,
  },
});
