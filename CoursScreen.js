import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  FlatList,
  Image,
  TextInput
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons, Ionicons, FontAwesome5 } from '@expo/vector-icons';

// Données de démonstration pour les cours
const coursesData = [
  {
    id: '1',
    title: 'Algorithmique',
    professor: 'Prof. Ahmed Bensouda',
    color: '#5a6cf3',
    progress: 75,
    nextClass: 'Lundi, 08:00 - 10:00',
    location: 'Salle 101',
    description: 'Cours d\'introduction aux algorithmes et structures de données. Ce cours couvre les concepts fondamentaux de la programmation algorithmique.',
    resources: [
      { id: 'r1', title: 'Cours 1: Introduction aux algorithmes', type: 'pdf', size: '2.4 MB', date: '15/09/2024' },
      { id: 'r2', title: 'Cours 2: Structures de données', type: 'pdf', size: '3.1 MB', date: '22/09/2024' },
      { id: 'r3', title: 'TD 1: Exercices sur les tableaux', type: 'pdf', size: '1.8 MB', date: '29/09/2024' },
      { id: 'r4', title: 'Correction TD 1', type: 'pdf', size: '2.2 MB', date: '06/10/2024' },
    ],
    assignments: [
      { id: 'a1', title: 'Devoir 1: Implémentation d\'algorithmes de tri', deadline: '15/10/2024', submitted: true },
      { id: 'a2', title: 'Devoir 2: Structures de données avancées', deadline: '05/11/2024', submitted: false },
    ]
  },
  {
    id: '2',
    title: 'Web Development',
    professor: 'Prof. Karim Alaoui',
    color: '#5a6cf3',
    progress: 60,
    nextClass: 'Lundi, 10:00 - 12:00',
    location: 'Room 101',
    description: 'Cours de développement web couvrant HTML, CSS, JavaScript et les frameworks modernes. Apprentissage des technologies front-end et back-end.',
    resources: [
      { id: 'r5', title: 'Cours 1: Introduction au HTML/CSS', type: 'pdf', size: '3.5 MB', date: '16/09/2024' },
      { id: 'r6', title: 'Cours 2: JavaScript fondamentaux', type: 'pdf', size: '4.2 MB', date: '23/09/2024' },
      { id: 'r7', title: 'TD 1: Création d\'une page web', type: 'zip', size: '5.8 MB', date: '30/09/2024' },
      { id: 'r8', title: 'Cours 3: Introduction à React', type: 'pdf', size: '3.9 MB', date: '07/10/2024' },
    ],
    assignments: [
      { id: 'a3', title: 'Projet: Site web personnel', deadline: '20/10/2024', submitted: true },
      { id: 'a4', title: 'Devoir: Application React', deadline: '10/11/2024', submitted: false },
    ]
  },
  {
    id: '3',
    title: 'Cloud Computing',
    professor: 'Prof. Samira Tazi',
    color: '#1e88e5',
    progress: 45,
    nextClass: 'Lundi, 13:00 - 15:00',
    location: 'Room 202',
    description: 'Introduction aux concepts du cloud computing, services cloud et déploiement d\'applications dans le cloud.',
    resources: [
      { id: 'r9', title: 'Cours 1: Introduction au Cloud', type: 'pdf', size: '2.8 MB', date: '16/09/2024' },
      { id: 'r10', title: 'Cours 2: Services AWS', type: 'pdf', size: '3.6 MB', date: '23/09/2024' },
      { id: 'r11', title: 'TD 1: Déploiement sur AWS', type: 'pdf', size: '2.1 MB', date: '30/09/2024' },
    ],
    assignments: [
      { id: 'a5', title: 'Projet: Application cloud', deadline: '25/10/2024', submitted: false },
    ]
  },
  {
    id: '4',
    title: 'Base de Données',
    professor: 'Prof. Mohamed Rachidi',
    color: '#ff7043',
    progress: 80,
    nextClass: 'Mardi, 08:00 - 10:00',
    location: 'Salle 105',
    description: 'Cours sur les bases de données relationnelles et non-relationnelles. Conception, modélisation et requêtes SQL.',
    resources: [
      { id: 'r12', title: 'Cours 1: Modèle relationnel', type: 'pdf', size: '3.2 MB', date: '17/09/2024' },
      { id: 'r13', title: 'Cours 2: SQL avancé', type: 'pdf', size: '2.9 MB', date: '24/09/2024' },
      { id: 'r14', title: 'TD 1: Exercices SQL', type: 'pdf', size: '1.7 MB', date: '01/10/2024' },
      { id: 'r15', title: 'Cours 3: NoSQL', type: 'pdf', size: '3.4 MB', date: '08/10/2024' },
    ],
    assignments: [
      { id: 'a6', title: 'Devoir 1: Conception de BDD', deadline: '18/10/2024', submitted: true },
      { id: 'a7', title: 'Projet: Application avec BDD', deadline: '15/11/2024', submitted: false },
    ]
  },
  {
    id: '5',
    title: 'Cybersecurity Essentials',
    professor: 'Prof. Rachid Hamdi',
    color: '#26a69a',
    progress: 65,
    nextClass: 'Mardi, 10:00 - 12:00',
    location: 'Lab 4',
    description: 'Cours sur les fondamentaux de la cybersécurité, les menaces et les techniques de protection des systèmes informatiques.',
    resources: [
      { id: 'r16', title: 'Cours 1: Introduction à la cybersécurité', type: 'pdf', size: '2.6 MB', date: '17/09/2024' },
      { id: 'r17', title: 'Cours 2: Cryptographie', type: 'pdf', size: '3.3 MB', date: '24/09/2024' },
      { id: 'r18', title: 'TD 1: Analyse de vulnérabilités', type: 'pdf', size: '2.0 MB', date: '01/10/2024' },
    ],
    assignments: [
      { id: 'a8', title: 'Devoir: Audit de sécurité', deadline: '22/10/2024', submitted: false },
    ]
  },
];

export default function CoursScreen({ navigation }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [activeTab, setActiveTab] = useState('resources'); // 'resources' or 'assignments'
  
  // Filtrer les cours en fonction de la recherche
  const filteredCourses = coursesData.filter(
    course => course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
              course.professor.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  // Fonction pour ouvrir les détails d'un cours
  const openCourseDetails = (course) => {
    setSelectedCourse(course);
  };
  
  // Fonction pour revenir à la liste des cours
  const backToCoursesList = () => {
    setSelectedCourse(null);
  };
  
  // Rendu d'une carte de cours
  const renderCourseCard = ({ item }) => (
    <TouchableOpacity 
      style={styles.courseCard} 
      onPress={() => openCourseDetails(item)}
      activeOpacity={0.9}
    >
      <LinearGradient 
        colors={[item.color, shadeColor(item.color, -20)]} 
        style={styles.courseCardGradient}
        start={{x: 0, y: 0}} 
        end={{x: 1, y: 1}}
      >
        <View style={styles.courseCardHeader}>
          <Text style={styles.courseTitle}>{item.title}</Text>
          <Text style={styles.courseProfessor}>{item.professor}</Text>
        </View>
        
        <View style={styles.courseProgressContainer}>
          <View style={styles.progressBarBackground}>
            <View style={[styles.progressBarFill, { width: `${item.progress}%`, backgroundColor: '#fff' }]} />
          </View>
          <Text style={styles.progressText}>{item.progress}% complété</Text>
        </View>
        
        <View style={styles.courseCardFooter}>
          <View style={styles.courseInfoItem}>
            <Ionicons name="time-outline" size={16} color="#fff" style={styles.courseInfoIcon} />
            <Text style={styles.courseInfoText}>{item.nextClass}</Text>
          </View>
          <View style={styles.courseInfoItem}>
            <Ionicons name="location-outline" size={16} color="#fff" style={styles.courseInfoIcon} />
            <Text style={styles.courseInfoText}>{item.location}</Text>
          </View>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
  
  // Fonction pour obtenir une couleur plus foncée ou plus claire
  const shadeColor = (color, percent) => {
    let R = parseInt(color.substring(1, 3), 16);
    let G = parseInt(color.substring(3, 5), 16);
    let B = parseInt(color.substring(5, 7), 16);

    R = parseInt(R * (100 + percent) / 100);
    G = parseInt(G * (100 + percent) / 100);
    B = parseInt(B * (100 + percent) / 100);

    R = (R < 255) ? R : 255;
    G = (G < 255) ? G : 255;
    B = (B < 255) ? B : 255;

    const RR = ((R.toString(16).length === 1) ? "0" + R.toString(16) : R.toString(16));
    const GG = ((G.toString(16).length === 1) ? "0" + G.toString(16) : G.toString(16));
    const BB = ((B.toString(16).length === 1) ? "0" + B.toString(16) : B.toString(16));

    return "#" + RR + GG + BB;
  };
  
  // Rendu d'un élément de ressource
  const renderResourceItem = ({ item }) => {
    // Déterminer l'icône en fonction du type de fichier
    let icon;
    switch(item.type) {
      case 'pdf':
        icon = <FontAwesome5 name="file-pdf" size={24} color="#f44336" />;
        break;
      case 'doc':
      case 'docx':
        icon = <FontAwesome5 name="file-word" size={24} color="#2196f3" />;
        break;
      case 'xls':
      case 'xlsx':
        icon = <FontAwesome5 name="file-excel" size={24} color="#4caf50" />;
        break;
      case 'ppt':
      case 'pptx':
        icon = <FontAwesome5 name="file-powerpoint" size={24} color="#ff9800" />;
        break;
      case 'zip':
        icon = <FontAwesome5 name="file-archive" size={24} color="#795548" />;
        break;
      default:
        icon = <FontAwesome5 name="file" size={24} color="#607d8b" />;
    }
    
    return (
      <TouchableOpacity style={styles.resourceItem} activeOpacity={0.7}>
        <View style={styles.resourceIcon}>
          {icon}
        </View>
        <View style={styles.resourceInfo}>
          <Text style={styles.resourceTitle}>{item.title}</Text>
          <View style={styles.resourceMeta}>
            <Text style={styles.resourceSize}>{item.size}</Text>
            <Text style={styles.resourceDate}>{item.date}</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.resourceDownload}>
          <Ionicons name="download-outline" size={24} color="#4f8cff" />
        </TouchableOpacity>
      </TouchableOpacity>
    );
  };
  
  // Rendu d'un élément de devoir
  const renderAssignmentItem = ({ item }) => (
    <TouchableOpacity style={styles.assignmentItem} activeOpacity={0.7}>
      <View style={styles.assignmentInfo}>
        <Text style={styles.assignmentTitle}>{item.title}</Text>
        <View style={styles.assignmentMeta}>
          <Text style={styles.assignmentDeadline}>Date limite: {item.deadline}</Text>
          <View style={[
            styles.assignmentStatus, 
            item.submitted ? styles.assignmentSubmitted : styles.assignmentPending
          ]}>
            <Text style={[
              styles.assignmentStatusText,
              item.submitted ? styles.assignmentSubmittedText : styles.assignmentPendingText
            ]}>
              {item.submitted ? 'Soumis' : 'En attente'}
            </Text>
          </View>
        </View>
      </View>
      <TouchableOpacity style={styles.assignmentAction}>
        {item.submitted ? (
          <Ionicons name="checkmark-circle" size={24} color="#4caf50" />
        ) : (
          <Ionicons name="arrow-up-circle" size={24} color="#4f8cff" />
        )}
      </TouchableOpacity>
    </TouchableOpacity>
  );
  
  // Rendu de l'écran principal (liste des cours)
  const renderCoursesListScreen = () => (
    <View style={styles.container}>
      {/* En-tête */}
      <LinearGradient colors={["#4f8cff", "#7c4dff"]} style={styles.header} start={{x:0, y:0}} end={{x:1, y:1}}>
        <TouchableOpacity 
          style={styles.menuButton}
          onPress={() => navigation.openDrawer()}
          activeOpacity={0.7}
        >
          <MaterialIcons name="menu" size={28} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Mes Cours</Text>
      </LinearGradient>
      
      {/* Barre de recherche */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#7b8ca6" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Rechercher un cours..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholderTextColor="#7b8ca6"
        />
        {searchQuery !== '' && (
          <TouchableOpacity onPress={() => setSearchQuery('')}>
            <Ionicons name="close-circle" size={20} color="#7b8ca6" />
          </TouchableOpacity>
        )}
      </View>
      
      {/* Liste des cours */}
      {filteredCourses.length > 0 ? (
        <FlatList
          data={filteredCourses}
          renderItem={renderCourseCard}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.coursesList}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <View style={styles.emptyState}>
          <Ionicons name="book-outline" size={60} color="#e0e6ed" />
          <Text style={styles.emptyStateText}>Aucun cours trouvé</Text>
        </View>
      )}
    </View>
  );
  
  // Rendu de l'écran de détails d'un cours
  const renderCourseDetailsScreen = () => (
    <View style={styles.container}>
      {/* En-tête du cours */}
      <LinearGradient 
        colors={[selectedCourse.color, shadeColor(selectedCourse.color, -20)]} 
        style={styles.courseDetailHeader}
        start={{x:0, y:0}} 
        end={{x:1, y:1}}
      >
        <TouchableOpacity 
          style={styles.backButton}
          onPress={backToCoursesList}
          activeOpacity={0.7}
        >
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        
        <View style={styles.courseDetailHeaderContent}>
          <Text style={styles.courseDetailTitle}>{selectedCourse.title}</Text>
          <Text style={styles.courseDetailProfessor}>{selectedCourse.professor}</Text>
          
          <View style={styles.courseDetailInfo}>
            <View style={styles.courseDetailInfoItem}>
              <Ionicons name="time-outline" size={16} color="#fff" style={styles.courseDetailInfoIcon} />
              <Text style={styles.courseDetailInfoText}>{selectedCourse.nextClass}</Text>
            </View>
            <View style={styles.courseDetailInfoItem}>
              <Ionicons name="location-outline" size={16} color="#fff" style={styles.courseDetailInfoIcon} />
              <Text style={styles.courseDetailInfoText}>{selectedCourse.location}</Text>
            </View>
          </View>
        </View>
      </LinearGradient>
      
      {/* Description du cours */}
      <View style={styles.courseDescription}>
        <Text style={styles.courseDescriptionTitle}>Description</Text>
        <Text style={styles.courseDescriptionText}>{selectedCourse.description}</Text>
      </View>
      
      {/* Onglets */}
      <View style={styles.tabsContainer}>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'resources' && styles.activeTab]}
          onPress={() => setActiveTab('resources')}
        >
          <Text style={[styles.tabText, activeTab === 'resources' && styles.activeTabText]}>Ressources</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'assignments' && styles.activeTab]}
          onPress={() => setActiveTab('assignments')}
        >
          <Text style={[styles.tabText, activeTab === 'assignments' && styles.activeTabText]}>Devoirs</Text>
        </TouchableOpacity>
      </View>
      
      {/* Contenu des onglets */}
      {activeTab === 'resources' ? (
        <FlatList
          data={selectedCourse.resources}
          renderItem={renderResourceItem}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.resourcesList}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyTabState}>
              <Text style={styles.emptyTabStateText}>Aucune ressource disponible</Text>
            </View>
          }
        />
      ) : (
        <FlatList
          data={selectedCourse.assignments}
          renderItem={renderAssignmentItem}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.assignmentsList}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyTabState}>
              <Text style={styles.emptyTabStateText}>Aucun devoir disponible</Text>
            </View>
          }
        />
      )}
    </View>
  );
  
  return selectedCourse ? renderCourseDetailsScreen() : renderCoursesListScreen();
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f8fc',
  },
  header: {
    paddingTop: 17,
    paddingBottom: 14,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuButton: {
    padding: 8,
    borderRadius: 8,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
    marginLeft: 20,
    marginBottom: 0,
    marginTop: -5,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    marginHorizontal: 16,
    marginVertical: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    shadowColor: '#b8c6db',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 2,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#333',
    paddingVertical: 8,
  },
  coursesList: {
    padding: 16,
    paddingBottom: 24,
  },
  courseCard: {
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: '#b8c6db',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
    overflow: 'hidden',
  },
  courseCardGradient: {
    padding: 16,
  },
  courseCardHeader: {
    marginBottom: 16,
  },
  courseTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  courseProfessor: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
  },
  courseProgressContainer: {
    marginBottom: 16,
  },
  progressBarBackground: {
    height: 6,
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderRadius: 3,
    marginBottom: 6,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 3,
  },
  progressText: {
    fontSize: 12,
    color: '#fff',
    textAlign: 'right',
  },
  courseCardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  courseInfoItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  courseInfoIcon: {
    marginRight: 4,
  },
  courseInfoText: {
    fontSize: 12,
    color: '#fff',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 100,
  },
  emptyStateText: {
    fontSize: 16,
    color: '#7b8ca6',
    marginTop: 10,
  },
  courseDetailHeader: {
    paddingTop: 40,
    paddingBottom: 24,
    paddingHorizontal: 20,
  },
  backButton: {
    padding: 8,
    borderRadius: 8,
    alignSelf: 'flex-start',
    marginBottom: 16,
  },
  courseDetailHeaderContent: {
    paddingHorizontal: 8,
  },
  courseDetailTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  courseDetailProfessor: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.8)',
    marginBottom: 16,
  },
  courseDetailInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  courseDetailInfoItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  courseDetailInfoIcon: {
    marginRight: 6,
  },
  courseDetailInfoText: {
    fontSize: 14,
    color: '#fff',
  },
  courseDescription: {
    backgroundColor: '#fff',
    padding: 16,
    margin: 16,
    borderRadius: 12,
    shadowColor: '#b8c6db',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 2,
  },
  courseDescriptionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  courseDescriptionText: {
    fontSize: 14,
    color: '#7b8ca6',
    lineHeight: 20,
  },
  tabsContainer: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    marginHorizontal: 16,
    borderRadius: 12,
    marginBottom: 16,
    padding: 4,
    shadowColor: '#b8c6db',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 2,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 8,
  },
  activeTab: {
    backgroundColor: '#4f8cff',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#7b8ca6',
  },
  activeTabText: {
    color: '#fff',
  },
  resourcesList: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  resourceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
    shadowColor: '#b8c6db',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  resourceIcon: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  resourceInfo: {
    flex: 1,
  },
  resourceTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
    marginBottom: 4,
  },
  resourceMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  resourceSize: {
    fontSize: 12,
    color: '#7b8ca6',
    marginRight: 12,
  },
  resourceDate: {
    fontSize: 12,
    color: '#7b8ca6',
  },
  resourceDownload: {
    padding: 8,
  },
  assignmentsList: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  assignmentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    shadowColor: '#b8c6db',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  assignmentInfo: {
    flex: 1,
  },
  assignmentTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
    marginBottom: 8,
  },
  assignmentMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  assignmentDeadline: {
    fontSize: 12,
    color: '#7b8ca6',
  },
  assignmentStatus: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  assignmentSubmitted: {
    backgroundColor: 'rgba(76, 175, 80, 0.1)',
  },
  assignmentPending: {
    backgroundColor: 'rgba(255, 152, 0, 0.1)',
  },
  assignmentStatusText: {
    fontSize: 12,
    fontWeight: '500',
  },
  assignmentSubmittedText: {
    color: '#4caf50',
  },
  assignmentPendingText: {
    color: '#ff9800',
  },
  assignmentAction: {
    padding: 8,
  },
  emptyTabState: {
    padding: 24,
    alignItems: 'center',
  },
  emptyTabStateText: {
    fontSize: 14,
    color: '#7b8ca6',
  },
});
