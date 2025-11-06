import React from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, StatusBar, Platform } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import AbsenceStudentCard from './EmployeeAbsenceCard';

export default function AbsenceScreen({ navigation }) {
  const statusBarHeight = Platform.OS === 'android' ? StatusBar.currentHeight : 0;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent={true} />
      <ScrollView style={{ flex: 1, backgroundColor: '#f4f8fc' }} contentContainerStyle={{ padding: 16, paddingTop: 36, paddingBottom: 32 }} showsVerticalScrollIndicator={false}>
        {/* Ultra creative/pro glassmorphism statistics card */}
        <View style={{
          backgroundColor: 'rgba(255,255,255,0.56)',
          borderRadius: 22,
          padding: 20,
          marginBottom: 36,
          shadowColor: '#b8c6db',
          shadowOffset: { width: 0, height: 8 },
          shadowOpacity: 0.12,
          shadowRadius: 18,
          elevation: 7,
          borderWidth: 1.2,
          borderColor: 'rgba(200,220,255,0.13)',
        }}>
          {/* Header */}
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 18 }}>
            <MaterialIcons name="bar-chart" size={22} color="#3a4a5a" style={{ opacity: 0.7, marginRight: 8 }} />
            <Text style={{ fontWeight: '700', fontSize: 17, color: '#3a4a5a', opacity: 0.75, letterSpacing: 0.5 }}>Statistiques</Text>
          </View>
          {/* Stats Row */}
          <View style={{ flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between' }}>
            {/* Justifiées */}
            <LinearGradient
              colors={['#b1f5d3', '#2ecc71']}
              style={{ flex: 1, borderRadius: 18, paddingVertical: 18, marginRight: 6, alignItems: 'center', shadowColor: '#2ecc71', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.11, shadowRadius: 6, elevation: 2, overflow: 'hidden' }}
              start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
            >
              {/* Unique creative BG: green wave + bubble */}
              <View style={{ position: 'absolute', left: -35, top: 30, width: 100, height: 60, backgroundColor: 'rgba(46,204,113,0.13)', borderTopLeftRadius: 60, borderTopRightRadius: 80, borderBottomRightRadius: 50, borderBottomLeftRadius: 40, transform: [{ rotate: '-18deg'}], zIndex: 0 }} />
              <View style={{ position: 'absolute', right: -18, top: -18, width: 38, height: 38, borderRadius: 19, backgroundColor: 'rgba(46,204,113,0.19)', zIndex: 0 }} />
              <MaterialIcons name="check-circle" size={24} color="#fff" style={{ marginBottom: 3, opacity: 0.85, zIndex: 1 }} />
              <Text style={{ fontWeight: 'bold', fontSize: 26, color: '#fff', marginBottom: 2, zIndex: 1 }}>2</Text>
              <Text style={{ color: '#fff', fontWeight: '600', fontSize: 13, opacity: 0.85, zIndex: 1 }}>Justifiées</Text>
            </LinearGradient>
            {/* Separator */}
            <View style={{ width: 8, alignItems: 'center' }}>
              <View style={{ width: 2, height: 42, borderRadius: 1, backgroundColor: 'rgba(130,150,180,0.12)' }} />
            </View>
            {/* En attente */}
            <LinearGradient
              colors={['#ffe0b2', '#ff9800']}
              style={{ flex: 1, borderRadius: 18, paddingVertical: 18, marginHorizontal: 6, alignItems: 'center', shadowColor: '#ff9800', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.11, shadowRadius: 6, elevation: 2, overflow: 'hidden' }}
              start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
            >
              {/* Unique creative BG: orange zigzag + circle */}
              <View style={{ position: 'absolute', left: -22, top: 20, width: 70, height: 12, backgroundColor: 'rgba(255,152,0,0.13)', borderRadius: 6, transform: [{ rotate: '-22deg'}], zIndex: 0 }} />
              <View style={{ position: 'absolute', left: -12, top: 38, width: 70, height: 12, backgroundColor: 'rgba(255,152,0,0.11)', borderRadius: 6, transform: [{ rotate: '-12deg'}], zIndex: 0 }} />
              <View style={{ position: 'absolute', right: -15, top: -18, width: 32, height: 32, borderRadius: 16, backgroundColor: 'rgba(255,152,0,0.18)', zIndex: 0 }} />
              <MaterialIcons name="hourglass-empty" size={24} color="#fff" style={{ marginBottom: 3, opacity: 0.85, zIndex: 1 }} />
              <Text style={{ fontWeight: 'bold', fontSize: 26, color: '#fff', marginBottom: 2, zIndex: 1 }}>2</Text>
              <Text style={{ color: '#fff', fontWeight: '600', fontSize: 13, opacity: 0.85, zIndex: 1 }}>En attente</Text>
            </LinearGradient>
            {/* Separator */}
            <View style={{ width: 8, alignItems: 'center' }}>
              <View style={{ width: 2, height: 42, borderRadius: 1, backgroundColor: 'rgba(130,150,180,0.12)' }} />
            </View>
            {/* Non justifiées */}
            <LinearGradient
              colors={['#ffd6d6', '#e74c3c']}
              style={{ flex: 1, borderRadius: 18, paddingVertical: 18, marginLeft: 6, alignItems: 'center', shadowColor: '#e74c3c', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.11, shadowRadius: 6, elevation: 2, overflow: 'hidden' }}
              start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
            >
              {/* Unique creative BG: red arc + triangle */}
              <View style={{ position: 'absolute', bottom: -22, left: -30, width: 80, height: 40, borderTopLeftRadius: 40, borderTopRightRadius: 40, backgroundColor: 'rgba(231,76,60,0.12)', zIndex: 0 }} />
              <View style={{ position: 'absolute', top: -20, right: -18, width: 38, height: 38, backgroundColor: 'rgba(231,76,60,0.18)', transform: [{ rotate: '32deg'}], borderBottomRightRadius: 38, zIndex: 0 }} />
              <MaterialIcons name="cancel" size={24} color="#fff" style={{ marginBottom: 3, opacity: 0.85, zIndex: 1 }} />
              <Text style={{ fontWeight: 'bold', fontSize: 26, color: '#fff', marginBottom: 2, zIndex: 1 }}>1</Text>
              <Text style={{ color: '#fff', fontWeight: '600', fontSize: 13, opacity: 0.85, zIndex: 1 }}>Non justifiées</Text>
            </LinearGradient>
          </View>
        </View>
        
        <AbsenceStudentCard
          date="2025-05-23"
          subject="Mathématiques"
          time="08:00 - 12:00"
          status="approved"
          comment="Justifié par un certificat médical."
        />
        <AbsenceStudentCard
          date="2025-05-24"
          subject="Physique"
          time="10:00 - 12:00"
          status="pending"
          comment="Justifié par un certificat médical."
        />
        <AbsenceStudentCard
          date="2025-05-25"
          subject="Anglais"
          time="14:00 - 16:00"
          status="approved"
          comment="Justifié par un certificat médical."
        />
        <AbsenceStudentCard
          date="2025-05-26"
          subject="Histoire"
          time="09:00 - 11:00"
          status="pending"
          comment="Justifié par un certificat médical."
        />
        <AbsenceStudentCard
          date="2025-05-27"
          subject="SVT"
          time="13:00 - 15:00"
          status="unjustified"
          comment="Absence non justifiée"
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f4f8fc',
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(245,248,255,0.98)',
    borderRadius: 22,
    paddingVertical: 16,
    paddingHorizontal: 18,
    marginVertical: 10,
    shadowColor: '#b8c6db',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.14,
    shadowRadius: 18,
    elevation: 7,
    minHeight: 90,
  },
  avatarWrapper: {
    marginRight: 16,
    width: 54,
    height: 54,
    borderRadius: 27,
    overflow: 'hidden',
    backgroundColor: '#e3e8ef',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#dbeafe',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.10,
    shadowRadius: 5,
    elevation: 2,
  },
  avatar: {
    width: 54,
    height: 54,
    borderRadius: 27,
  },
  avatarFallback: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: '#cfd8e3',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInitials: {
    color: '#4a5a6a',
    fontWeight: 'bold',
    fontSize: 20,
    letterSpacing: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a2537',
    marginBottom: 2,
  },
  role: {
    fontSize: 14,
    color: '#7b8ca6',
    marginBottom: 6,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaText: {
    fontSize: 13,
    color: '#7b8ca6',
    marginRight: 12,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
    backgroundColor: 'rgba(46,204,113,0.1)',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#2ecc71',
    letterSpacing: 0.3,
    textTransform: 'uppercase',
    fontFamily: '-apple-system, Roboto, Helvetica Neue, sans-serif',
  },
});
