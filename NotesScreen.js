import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Platform, StatusBar, Animated, Dimensions, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons, Ionicons, FontAwesome5 } from '@expo/vector-icons';

const SEMESTERS = [
  { label: 'Semestre N° 1', value: 1 },
  { label: 'Semestre N° 2', value: 2 },
];

// Example data
const EXAMPLE_NOTES = [
  {
    subject: 'Mathématiques',
    grade: '6,25',
    color: ['#5a7cff', '#3756d6'],
    semester: 2,
    control: 1,
    date: 'ven. 02 mai 2025',
  },
  {
    subject: 'Anglais',
    grade: '6,00',
    color: ['#ffd740', '#ffb300'],
    semester: 2,
    control: 1,
    date: 'ven. 02 mai 2025',
  },
  {
    subject: 'جغرافيا',
    grade: '10,00',
    color: ['#388e3c', '#43a047'],
    semester: 2,
    control: 1,
    date: 'ven. 02 mai 2025',
  },
  {
    subject: 'تربية مدنية',
    grade: '10,00',
    color: ['#26a69a', '#43e2c6'],
    semester: 2,
    control: 1,
    date: 'ven. 02 mai 2025',
  },
  {
    subject: 'تربية اسلامية',
    grade: '9,75',
    color: ['#7c4dff', '#536dfe'],
    semester: 2,
    control: 1,
    date: 'ven. 02 mai 2025',
  },
  {
    subject: 'تاريخ',
    grade: '10,00',
    color: ['#29b6f6', '#0288d1'],
    semester: 2,
    control: 1,
    date: 'ven. 02 mai 2025',
  },
];

export default function NotesScreen({ navigation }) {
  const [selectedSemester, setSelectedSemester] = useState(2);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState('all');
  const [selectedControl, setSelectedControl] = useState('all');
  const [sortBy, setSortBy] = useState('date'); // 'date', 'grade', 'subject'
  
  // Animation pour la barre latérale
  const sidebarWidth = Dimensions.get('window').width * 0.75;
  const sidebarAnim = useRef(new Animated.Value(-sidebarWidth)).current;
  
  // Ouvrir la barre latérale
  const openSidebar = () => {
    setSidebarOpen(true);
    Animated.timing(sidebarAnim, {
      toValue: 0,
      duration: 250,
      useNativeDriver: true
    }).start();
  };
  
  // Fermer la barre latérale
  const closeSidebar = () => {
    Animated.timing(sidebarAnim, {
      toValue: -sidebarWidth,
      duration: 250,
      useNativeDriver: true
    }).start(() => setSidebarOpen(false));
  };
  
  // Filtrer et trier les notes
  let filteredNotes = EXAMPLE_NOTES.filter(note => note.semester === selectedSemester);
  
  if (selectedSubject !== 'all') {
    filteredNotes = filteredNotes.filter(note => note.subject === selectedSubject);
  }
  
  if (selectedControl !== 'all') {
    filteredNotes = filteredNotes.filter(note => note.control === parseInt(selectedControl));
  }
  
  // Trier les notes
  filteredNotes.sort((a, b) => {
    if (sortBy === 'grade') {
      return parseFloat(b.grade.replace(',', '.')) - parseFloat(a.grade.replace(',', '.'));
    } else if (sortBy === 'subject') {
      return a.subject.localeCompare(b.subject);
    } else {
      // Par défaut, trier par date (le plus récent d'abord)
      return new Date(b.date) - new Date(a.date);
    }
  });
  
  // Obtenir la liste des matières uniques
  const subjects = ['all', ...new Set(EXAMPLE_NOTES.map(note => note.subject))];
  
  // Obtenir la liste des contrôles uniques
  const controls = ['all', ...new Set(EXAMPLE_NOTES.map(note => note.control.toString()))];

  return (
    <View style={{ flex: 1, backgroundColor: '#f4f8fc' }}>
      <StatusBar barStyle="dark-content" backgroundColor="#f4f8fc" />
      {/* Header */}
      <LinearGradient colors={["#4f8cff", "#7c4dff"]} style={styles.header} start={{x:0, y:0}} end={{x:1, y:1}}>
        <TouchableOpacity 
          style={styles.menuButton}
          onPress={() => navigation.openDrawer()}
          activeOpacity={0.7}
        >
          <MaterialIcons name="menu" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Notes</Text>
        <TouchableOpacity 
          style={styles.filterButton}
          onPress={openSidebar}
          activeOpacity={0.7}
        >
          <MaterialIcons name="filter-list" size={24} color="#fff" />
        </TouchableOpacity>
      </LinearGradient>
      {/* Semester toggle */}
      <View style={styles.semesterToggleRow}>
        {SEMESTERS.map(s => (
          <TouchableOpacity
            key={s.value}
            style={[styles.semesterBtn, selectedSemester === s.value && styles.semesterBtnActive]}
            onPress={() => setSelectedSemester(s.value)}
            activeOpacity={0.85}
          >
            <Text style={[styles.semesterBtnText, selectedSemester === s.value && styles.semesterBtnTextActive]}>{s.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
      {/* Notes List */}
      <FlatList
        data={filteredNotes}
        keyExtractor={(_, idx) => idx.toString()}
        contentContainerStyle={{ padding: 16, paddingTop: 0 }}
        renderItem={({ item }) => (
          <LinearGradient
            colors={item.color}
            start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
            style={styles.noteCard}
          >
            <View style={styles.cardRow}>
              <Text style={styles.subjectText}>{item.subject}</Text>
              <Text style={styles.gradeText}>{item.grade}</Text>
            </View>
            <View style={styles.cardRow}>
              <Text style={styles.semesterText}>Semestre N° {item.semester}  <Text style={styles.controlText}>Contrôle N° {item.control}</Text></Text>
              <Text style={styles.dateText}>{item.date}</Text>
            </View>
          </LinearGradient>
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="document-text-outline" size={60} color="#e0e6ed" />
            <Text style={styles.emptyText}>Aucune note trouvée avec les filtres sélectionnés.</Text>
            <TouchableOpacity 
              style={styles.resetButton}
              onPress={() => {
                setSelectedSubject('all');
                setSelectedControl('all');
                setSortBy('date');
              }}
            >
              <Text style={styles.resetButtonText}>Réinitialiser les filtres</Text>
            </TouchableOpacity>
          </View>
        }
      />
      
      {/* Sidebar Overlay */}
      {sidebarOpen && (
        <TouchableOpacity 
          style={styles.overlay}
          activeOpacity={1}
          onPress={closeSidebar}
        />
      )}
      
      {/* Sidebar */}
      <Animated.View 
        style={[
          styles.sidebar,
          { transform: [{ translateX: sidebarAnim }] }
        ]}
      >
        <View style={styles.sidebarHeader}>
          <Text style={styles.sidebarTitle}>Filtres et options</Text>
          <TouchableOpacity onPress={closeSidebar}>
            <Ionicons name="close" size={24} color="#333" />
          </TouchableOpacity>
        </View>
        
        <ScrollView style={styles.sidebarContent}>
          {/* Tri */}
          <View style={styles.filterSection}>
            <Text style={styles.filterSectionTitle}>Trier par</Text>
            <View style={styles.filterOptions}>
              <TouchableOpacity 
                style={[styles.filterOption, sortBy === 'date' && styles.filterOptionActive]}
                onPress={() => setSortBy('date')}
              >
                <Ionicons 
                  name="calendar-outline" 
                  size={18} 
                  color={sortBy === 'date' ? '#fff' : '#4f8cff'} 
                  style={styles.filterOptionIcon} 
                />
                <Text style={[styles.filterOptionText, sortBy === 'date' && styles.filterOptionTextActive]}>Date</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.filterOption, sortBy === 'grade' && styles.filterOptionActive]}
                onPress={() => setSortBy('grade')}
              >
                <Ionicons 
                  name="stats-chart-outline" 
                  size={18} 
                  color={sortBy === 'grade' ? '#fff' : '#4f8cff'} 
                  style={styles.filterOptionIcon} 
                />
                <Text style={[styles.filterOptionText, sortBy === 'grade' && styles.filterOptionTextActive]}>Note</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.filterOption, sortBy === 'subject' && styles.filterOptionActive]}
                onPress={() => setSortBy('subject')}
              >
                <Ionicons 
                  name="book-outline" 
                  size={18} 
                  color={sortBy === 'subject' ? '#fff' : '#4f8cff'} 
                  style={styles.filterOptionIcon} 
                />
                <Text style={[styles.filterOptionText, sortBy === 'subject' && styles.filterOptionTextActive]}>Matière</Text>
              </TouchableOpacity>
            </View>
          </View>
          
          {/* Filtre par matière */}
          <View style={styles.filterSection}>
            <Text style={styles.filterSectionTitle}>Matière</Text>
            <View style={styles.filterOptions}>
              {subjects.map((subject, index) => (
                <TouchableOpacity 
                  key={index}
                  style={[styles.filterOption, selectedSubject === subject && styles.filterOptionActive]}
                  onPress={() => setSelectedSubject(subject)}
                >
                  <Text style={[styles.filterOptionText, selectedSubject === subject && styles.filterOptionTextActive]}>
                    {subject === 'all' ? 'Toutes les matières' : subject}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
          
          {/* Filtre par contrôle */}
          <View style={styles.filterSection}>
            <Text style={styles.filterSectionTitle}>Contrôle</Text>
            <View style={styles.filterOptions}>
              {controls.map((control, index) => (
                <TouchableOpacity 
                  key={index}
                  style={[styles.filterOption, selectedControl === control && styles.filterOptionActive]}
                  onPress={() => setSelectedControl(control)}
                >
                  <Text style={[styles.filterOptionText, selectedControl === control && styles.filterOptionTextActive]}>
                    {control === 'all' ? 'Tous les contrôles' : `Contrôle N° ${control}`}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
          
          {/* Bouton de réinitialisation */}
          <TouchableOpacity 
            style={styles.resetAllButton}
            onPress={() => {
              setSelectedSubject('all');
              setSelectedControl('all');
              setSortBy('date');
              closeSidebar();
            }}
          >
            <Text style={styles.resetAllButtonText}>Réinitialiser tous les filtres</Text>
          </TouchableOpacity>
        </ScrollView>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingTop: 17,
    paddingBottom: 14,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 0,
    marginTop: -5,
    paddingTop: 20,
    paddingBottom: 11,
    letterSpacing: 0.8,
  },
  menuButton: {
    padding: 8,
    borderRadius: 8,
  },
  filterButton: {
    padding: 8,
    borderRadius: 8,
  },
  semesterToggleRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    backgroundColor: '#f0f2f7',
    borderRadius: 18,
    marginHorizontal: 32,
    padding: 4,
  },
  semesterBtn: {
    paddingVertical: 8,
    paddingHorizontal: 22,
    borderRadius: 14,
  },
  semesterBtnActive: {
    backgroundColor: '#fff',
    elevation: 2,
    shadowColor: '#b8c6db',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.10,
    shadowRadius: 7,
  },
  semesterBtnText: {
    color: '#a7b6c8',
    fontSize: 15,
    fontWeight: '700',
  },
  semesterBtnTextActive: {
    color: '#3756d6',
  },
  noteCard: {
    borderRadius: 18,
    paddingVertical: 18,
    paddingHorizontal: 18,
    marginBottom: 18,
    shadowColor: '#b8c6db',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.10,
    shadowRadius: 7,
    elevation: 2,
  },
  cardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 2,
  },
  subjectText: {
    color: '#fff',
    fontSize: 19,
    fontWeight: 'bold',
    letterSpacing: 0.8,
  },
  gradeText: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  semesterText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
    opacity: 0.92,
  },
  controlText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
    opacity: 0.92,
  },
  dateText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
    opacity: 0.92,
  },
  emptyText: {
    textAlign: 'center',
    color: '#a7b6c8',
    fontSize: 15,
    marginTop: 40,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 32,
    padding: 20,
  },
  resetButton: {
    backgroundColor: '#4f8cff',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  resetButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    zIndex: 10,
  },
  sidebar: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    width: '75%',
    backgroundColor: '#fff',
    zIndex: 20,
    shadowColor: '#000',
    shadowOffset: { width: 2, height: 0 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 10,
  },
  sidebarHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e6ed',
  },
  sidebarTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  sidebarContent: {
    flex: 1,
    padding: 20,
  },
  filterSection: {
    marginBottom: 24,
  },
  filterSectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  filterOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -4,
  },
  filterOption: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f4f8',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    marginHorizontal: 4,
    marginBottom: 8,
  },
  filterOptionActive: {
    backgroundColor: '#4f8cff',
  },
  filterOptionIcon: {
    marginRight: 6,
  },
  filterOptionText: {
    color: '#4f8cff',
    fontWeight: '500',
  },
  filterOptionTextActive: {
    color: '#fff',
  },
  resetAllButton: {
    backgroundColor: '#f0f4f8',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 24,
  },
  resetAllButtonText: {
    color: '#4f8cff',
    fontWeight: 'bold',
    fontSize: 14,
  },
});
