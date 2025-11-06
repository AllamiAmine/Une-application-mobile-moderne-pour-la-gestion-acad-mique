import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  FlatList,
  Modal,
  TextInput
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons, Ionicons, FontAwesome5, AntDesign } from '@expo/vector-icons';

// Données de démonstration pour les sanctions disciplinaires
const disciplinaryData = [
  {
    id: '1',
    date: '15/09/2024',
    type: 'Avertissement',
    reason: 'Retards répétés',
    description: 'Trois retards consécutifs aux cours de Mathématiques',
    severity: 'low',
    status: 'active',
    issuedBy: 'Prof. Ahmed Bensouda',
    comments: [
      { id: 'c1', author: 'Directeur des études', date: '16/09/2024', text: 'Veuillez prendre les mesures nécessaires pour éviter de futurs retards.' },
      { id: 'c2', author: 'Étudiant', date: '17/09/2024', text: 'Je m\'engage à être ponctuel à l\'avenir.' }
    ]
  },
  {
    id: '2',
    date: '22/10/2024',
    type: 'Blâme',
    reason: 'Comportement inapproprié',
    description: 'Perturbation répétée pendant le cours de Physique',
    severity: 'medium',
    status: 'active',
    issuedBy: 'Prof. Karim Alaoui',
    comments: [
      { id: 'c3', author: 'Conseiller d\'éducation', date: '23/10/2024', text: 'Un entretien avec les parents est nécessaire.' }
    ]
  },
  {
    id: '3',
    date: '05/11/2024',
    type: 'Exclusion temporaire',
    reason: 'Fraude lors d\'un examen',
    description: 'Utilisation non autorisée de documents pendant l\'examen de Chimie',
    severity: 'high',
    status: 'completed',
    issuedBy: 'Conseil de discipline',
    duration: '3 jours',
    startDate: '07/11/2024',
    endDate: '09/11/2024',
    comments: [
      { id: 'c4', author: 'Directeur', date: '06/11/2024', text: 'La décision a été prise après délibération du conseil de discipline.' },
      { id: 'c5', author: 'Parent', date: '06/11/2024', text: 'Nous avons pris connaissance de la sanction et en discuterons avec notre enfant.' }
    ]
  },
  {
    id: '4',
    date: '18/12/2024',
    type: 'Avertissement',
    reason: 'Absence non justifiée',
    description: 'Absence non justifiée à l\'examen de mi-semestre d\'Informatique',
    severity: 'low',
    status: 'pending',
    issuedBy: 'Prof. Rachid Hamdi',
    comments: []
  },
  {
    id: '5',
    date: '10/01/2025',
    type: 'Travail d\'intérêt général',
    reason: 'Dégradation de matériel',
    description: 'Dégradation volontaire d\'un ordinateur dans la salle informatique',
    severity: 'medium',
    status: 'active',
    issuedBy: 'Conseil de discipline',
    duration: '10 heures',
    startDate: '15/01/2025',
    endDate: '30/01/2025',
    comments: [
      { id: 'c6', author: 'Responsable informatique', date: '11/01/2025', text: 'Le travail consistera à aider à la maintenance des équipements informatiques.' }
    ]
  }
];

export default function DisciplinairesScreen({ navigation }) {
  const [selectedSanction, setSelectedSanction] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [filter, setFilter] = useState('all'); // 'all', 'active', 'completed', 'pending'
  
  // Filtrer les sanctions en fonction du filtre sélectionné
  const filteredSanctions = disciplinaryData.filter(sanction => {
    if (filter === 'all') return true;
    return sanction.status === filter;
  });
  
  // Ouvrir les détails d'une sanction
  const openSanctionDetails = (sanction) => {
    setSelectedSanction(sanction);
    setModalVisible(true);
  };
  
  // Ajouter un nouveau commentaire
  const addComment = () => {
    if (newComment.trim() === '') return;
    
    // Dans une application réelle, vous enverriez ceci à une API
    // Ici, nous simulons simplement l'ajout local
    const updatedSanction = { 
      ...selectedSanction,
      comments: [
        ...selectedSanction.comments,
        {
          id: `c${Math.random().toString(36).substr(2, 9)}`,
          author: 'Étudiant',
          date: new Date().toLocaleDateString('fr-FR'),
          text: newComment.trim()
        }
      ]
    };
    
    setSelectedSanction(updatedSanction);
    setNewComment('');
  };
  
  // Obtenir la couleur en fonction de la gravité
  const getSeverityColor = (severity) => {
    switch(severity) {
      case 'low': return '#4caf50';
      case 'medium': return '#ff9800';
      case 'high': return '#f44336';
      default: return '#4caf50';
    }
  };
  
  // Obtenir le texte du statut
  const getStatusText = (status) => {
    switch(status) {
      case 'active': return 'En cours';
      case 'completed': return 'Terminée';
      case 'pending': return 'En attente';
      default: return 'Inconnu';
    }
  };
  
  // Obtenir la couleur du statut
  const getStatusColor = (status) => {
    switch(status) {
      case 'active': return '#2196f3';
      case 'completed': return '#4caf50';
      case 'pending': return '#ff9800';
      default: return '#607d8b';
    }
  };
  
  // Rendu d'un élément de sanction
  const renderSanctionItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.sanctionCard} 
      onPress={() => openSanctionDetails(item)}
      activeOpacity={0.9}
    >
      <View style={styles.sanctionHeader}>
        <View style={styles.sanctionTypeContainer}>
          <View style={[styles.severityIndicator, { backgroundColor: getSeverityColor(item.severity) }]} />
          <Text style={styles.sanctionType}>{item.type}</Text>
        </View>
        <Text style={styles.sanctionDate}>{item.date}</Text>
      </View>
      
      <Text style={styles.sanctionReason}>{item.reason}</Text>
      <Text style={styles.sanctionDescription} numberOfLines={2}>{item.description}</Text>
      
      <View style={styles.sanctionFooter}>
        <Text style={styles.sanctionIssuedBy}>Par: {item.issuedBy}</Text>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) + '20' }]}>
          <Text style={[styles.statusText, { color: getStatusColor(item.status) }]}>{getStatusText(item.status)}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
  
  // Rendu des détails d'une sanction (modal)
  const renderSanctionDetailsModal = () => (
    <Modal
      animationType="slide"
      transparent={true}
      visible={modalVisible}
      onRequestClose={() => setModalVisible(false)}
    >
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <TouchableOpacity 
              style={styles.closeButton}
              onPress={() => setModalVisible(false)}
            >
              <AntDesign name="close" size={24} color="#333" />
            </TouchableOpacity>
            <Text style={styles.modalTitle}>Détails de la sanction</Text>
          </View>
          
          {selectedSanction && (
            <ScrollView style={styles.detailsContainer}>
              <View style={styles.detailSection}>
                <Text style={styles.detailLabel}>Type de sanction</Text>
                <View style={styles.detailValueContainer}>
                  <View style={[styles.severityIndicator, { backgroundColor: getSeverityColor(selectedSanction.severity) }]} />
                  <Text style={styles.detailValue}>{selectedSanction.type}</Text>
                </View>
              </View>
              
              <View style={styles.detailSection}>
                <Text style={styles.detailLabel}>Date d'émission</Text>
                <Text style={styles.detailValue}>{selectedSanction.date}</Text>
              </View>
              
              <View style={styles.detailSection}>
                <Text style={styles.detailLabel}>Motif</Text>
                <Text style={styles.detailValue}>{selectedSanction.reason}</Text>
              </View>
              
              <View style={styles.detailSection}>
                <Text style={styles.detailLabel}>Description</Text>
                <Text style={styles.detailValue}>{selectedSanction.description}</Text>
              </View>
              
              <View style={styles.detailSection}>
                <Text style={styles.detailLabel}>Émis par</Text>
                <Text style={styles.detailValue}>{selectedSanction.issuedBy}</Text>
              </View>
              
              <View style={styles.detailSection}>
                <Text style={styles.detailLabel}>Statut</Text>
                <View style={[styles.statusBadge, { backgroundColor: getStatusColor(selectedSanction.status) + '20' }]}>
                  <Text style={[styles.statusText, { color: getStatusColor(selectedSanction.status) }]}>
                    {getStatusText(selectedSanction.status)}
                  </Text>
                </View>
              </View>
              
              {selectedSanction.duration && (
                <View style={styles.detailSection}>
                  <Text style={styles.detailLabel}>Durée</Text>
                  <Text style={styles.detailValue}>{selectedSanction.duration}</Text>
                </View>
              )}
              
              {selectedSanction.startDate && selectedSanction.endDate && (
                <View style={styles.detailSection}>
                  <Text style={styles.detailLabel}>Période</Text>
                  <Text style={styles.detailValue}>Du {selectedSanction.startDate} au {selectedSanction.endDate}</Text>
                </View>
              )}
              
              <View style={styles.commentsSection}>
                <Text style={styles.commentsTitle}>Commentaires</Text>
                
                {selectedSanction.comments.length > 0 ? (
                  selectedSanction.comments.map(comment => (
                    <View key={comment.id} style={styles.commentItem}>
                      <View style={styles.commentHeader}>
                        <Text style={styles.commentAuthor}>{comment.author}</Text>
                        <Text style={styles.commentDate}>{comment.date}</Text>
                      </View>
                      <Text style={styles.commentText}>{comment.text}</Text>
                    </View>
                  ))
                ) : (
                  <Text style={styles.noCommentsText}>Aucun commentaire</Text>
                )}
                
                <View style={styles.addCommentSection}>
                  <TextInput
                    style={styles.commentInput}
                    placeholder="Ajouter un commentaire..."
                    value={newComment}
                    onChangeText={setNewComment}
                    multiline
                  />
                  <TouchableOpacity 
                    style={[styles.addCommentButton, { opacity: newComment.trim() === '' ? 0.5 : 1 }]}
                    onPress={addComment}
                    disabled={newComment.trim() === ''}
                  >
                    <Text style={styles.addCommentButtonText}>Envoyer</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </ScrollView>
          )}
        </View>
      </View>
    </Modal>
  );
  
  return (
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
        <Text style={styles.headerTitle}>Sanctions Disciplinaires</Text>
      </LinearGradient>
      
      {/* Filtres */}
      <View style={styles.filtersContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filtersScrollContent}>
          <TouchableOpacity 
            style={[styles.filterButton, filter === 'all' && styles.activeFilter]}
            onPress={() => setFilter('all')}
          >
            <Text style={[styles.filterText, filter === 'all' && styles.activeFilterText]}>Toutes</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.filterButton, filter === 'active' && styles.activeFilter]}
            onPress={() => setFilter('active')}
          >
            <Text style={[styles.filterText, filter === 'active' && styles.activeFilterText]}>En cours</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.filterButton, filter === 'pending' && styles.activeFilter]}
            onPress={() => setFilter('pending')}
          >
            <Text style={[styles.filterText, filter === 'pending' && styles.activeFilterText]}>En attente</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.filterButton, filter === 'completed' && styles.activeFilter]}
            onPress={() => setFilter('completed')}
          >
            <Text style={[styles.filterText, filter === 'completed' && styles.activeFilterText]}>Terminées</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
      
      {/* Liste des sanctions */}
      {filteredSanctions.length > 0 ? (
        <FlatList
          data={filteredSanctions}
          renderItem={renderSanctionItem}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.sanctionsList}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <View style={styles.emptyState}>
          <Ionicons name="warning-outline" size={60} color="#e0e6ed" />
          <Text style={styles.emptyStateText}>Aucune sanction disciplinaire trouvée</Text>
        </View>
      )}
      
      {/* Modal des détails */}
      {renderSanctionDetailsModal()}
    </View>
  );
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
    fontSize: 20,
    fontWeight: 'bold',
    marginLeft: 20,
    marginBottom: 0,
    marginTop: -5,
    paddingTop: 20,
    paddingBottom: 11,
    letterSpacing: 0.8,
  },
  filtersContainer: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e6ed',
    backgroundColor: '#fff',
  },
  filtersScrollContent: {
    paddingHorizontal: 16,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    backgroundColor: '#f0f4f8',
  },
  activeFilter: {
    backgroundColor: '#4f8cff',
  },
  filterText: {
    fontSize: 14,
    color: '#7b8ca6',
    fontWeight: '500',
  },
  activeFilterText: {
    color: '#fff',
  },
  sanctionsList: {
    padding: 16,
    paddingBottom: 24,
  },
  sanctionCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#b8c6db',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 2,
  },
  sanctionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  sanctionTypeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  severityIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  sanctionType: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  sanctionDate: {
    fontSize: 14,
    color: '#7b8ca6',
  },
  sanctionReason: {
    fontSize: 15,
    color: '#333',
    marginBottom: 6,
  },
  sanctionDescription: {
    fontSize: 14,
    color: '#7b8ca6',
    marginBottom: 12,
  },
  sanctionFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sanctionIssuedBy: {
    fontSize: 13,
    color: '#7b8ca6',
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '500',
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
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    height: '90%',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e6ed',
  },
  closeButton: {
    padding: 8,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginLeft: 16,
  },
  detailsContainer: {
    padding: 16,
  },
  detailSection: {
    marginBottom: 16,
  },
  detailLabel: {
    fontSize: 14,
    color: '#7b8ca6',
    marginBottom: 4,
  },
  detailValueContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailValue: {
    fontSize: 16,
    color: '#333',
  },
  commentsSection: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#e0e6ed',
  },
  commentsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  commentItem: {
    backgroundColor: '#f0f4f8',
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
  },
  commentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  commentAuthor: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
  },
  commentDate: {
    fontSize: 12,
    color: '#7b8ca6',
  },
  commentText: {
    fontSize: 14,
    color: '#333',
  },
  noCommentsText: {
    fontSize: 14,
    color: '#7b8ca6',
    fontStyle: 'italic',
    textAlign: 'center',
    marginVertical: 16,
  },
  addCommentSection: {
    marginTop: 16,
  },
  commentInput: {
    backgroundColor: '#f0f4f8',
    borderRadius: 12,
    padding: 12,
    fontSize: 14,
    color: '#333',
    minHeight: 80,
    textAlignVertical: 'top',
    marginBottom: 8,
  },
  addCommentButton: {
    backgroundColor: '#4f8cff',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
  },
  addCommentButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
  },
});
