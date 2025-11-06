import React, { useState } from 'react';
import { useUser } from './UserContext';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  Switch, 
  TextInput,
  Alert,
  Image,
  Modal,
  Linking,
  ActivityIndicator
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons, Ionicons, FontAwesome5 } from '@expo/vector-icons';

export default function SettingsScreen({ navigation }) {
  // Utiliser le contexte utilisateur
  const { userInfo, updateUserInfo } = useUser();
  
  // États pour les paramètres
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [biometricEnabled, setBiometricEnabled] = useState(false);
  const [cacheSize, setCacheSize] = useState('2.4 MB');
  const [isLoading, setIsLoading] = useState(false);
  
  // États pour l'édition du profil
  const [editingProfile, setEditingProfile] = useState(false);
  const [fullName, setFullName] = useState(userInfo.fullName);
  const [email, setEmail] = useState(userInfo.email);
  const [phone, setPhone] = useState(userInfo.phone);
  
  // États pour le changement de mot de passe
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');
  
  // Fonction pour sauvegarder les paramètres (simulée)
  const saveSettings = () => {
    // Simulation de sauvegarde
    console.log('Paramètres sauvegardés');
  };
  
  // Simuler le vidage du cache
  const clearCache = () => {
    setIsLoading(true);
    setTimeout(() => {
      setCacheSize('0 MB');
      setIsLoading(false);
      Alert.alert('Succès', 'Le cache a été vidé avec succès.');
    }, 1500);
  };
  
  // Simuler l'activation/désactivation de l'authentification biométrique
  const toggleBiometric = () => {
    setBiometricEnabled(!biometricEnabled);
    Alert.alert(
      biometricEnabled ? 'Désactivé' : 'Activé', 
      biometricEnabled ? 'L\'authentification biométrique a été désactivée.' : 'L\'authentification biométrique a été activée.'
    );
    saveSettings();
  };
  
  // Changer le mot de passe
  const changePassword = () => {
    setShowPasswordModal(true);
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setPasswordError('');
  };
  
  // Sauvegarder le nouveau mot de passe
  const saveNewPassword = () => {
    setPasswordError('');
    
    // Validation des champs
    if (!currentPassword || !newPassword || !confirmPassword) {
      setPasswordError('Tous les champs sont obligatoires');
      return;
    }
    
    if (newPassword !== confirmPassword) {
      setPasswordError('Les mots de passe ne correspondent pas');
      return;
    }
    
    if (newPassword.length < 8) {
      setPasswordError('Le mot de passe doit contenir au moins 8 caractères');
      return;
    }
    
    setIsLoading(true);
    
    // Simuler un appel API pour changer le mot de passe
    setTimeout(() => {
      setIsLoading(false);
      setShowPasswordModal(false);
      Alert.alert('Succès', 'Votre mot de passe a été modifié avec succès.');
    }, 1500);
  };
  

  const showLanguageOptions = () => {
    Alert.alert(
      "Choisir une langue",
      "Sélectionnez votre langue préférée",
      [
        { text: "Français", onPress: () => Alert.alert('Langue modifiée', 'La langue a été changée en Français') },
        { text: "English", onPress: () => Alert.alert('Langue modifiée', 'La langue a été changée en Anglais') },
        { text: "العربية", onPress: () => Alert.alert('Langue modifiée', 'La langue a été changée en Arabe') },
        { text: "Annuler", style: "cancel" }
      ]
    );
  };
  
  // Fonction pour afficher les options de taille de police
  const showFontSizeOptions = () => {
    Alert.alert(
      "Taille de police",
      "Sélectionnez la taille de police",
      [
        { text: "Petit", onPress: () => Alert.alert('Taille modifiée', 'La taille de police a été changée en Petit') },
        { text: "Moyen", onPress: () => Alert.alert('Taille modifiée', 'La taille de police a été changée en Moyen') },
        { text: "Grand", onPress: () => Alert.alert('Taille modifiée', 'La taille de police a été changée en Grand') },
        { text: "Très grand", onPress: () => Alert.alert('Taille modifiée', 'La taille de police a été changée en Très grand') },
        { text: "Annuler", style: "cancel" }
      ]
    );
  };
  
  // Fonction pour afficher les options d'utilisation des données
  const showDataUsageOptions = () => {
    Alert.alert(
      "Utilisation des données",
      "Sélectionnez votre préférence d'utilisation des données",
      [
        { text: "Économie maximale", onPress: () => Alert.alert('Préférence modifiée', 'L\'utilisation des données a été changée en Économie maximale') },
        { text: "Optimisé", onPress: () => Alert.alert('Préférence modifiée', 'L\'utilisation des données a été changée en Optimisé') },
        { text: "Haute qualité", onPress: () => Alert.alert('Préférence modifiée', 'L\'utilisation des données a été changée en Haute qualité') },
        { text: "Annuler", style: "cancel" }
      ]
    );
  };
  
  // Fonction pour sauvegarder les modifications du profil
  const saveProfileChanges = () => {
    // Mettre à jour le contexte utilisateur
    updateUserInfo({
      fullName,
      email,
      phone
    });
    
    setEditingProfile(false);
    Alert.alert('Succès', 'Vos informations de profil ont été mises à jour.');
  };
  
  // Fonction pour annuler les modifications du profil
  const cancelProfileChanges = () => {
    setEditingProfile(false);
    // Réinitialiser les valeurs à celles du contexte
    setFullName(userInfo.fullName);
    setEmail(userInfo.email);
    setPhone(userInfo.phone);
  };

  // Fonction pour confirmer la déconnexion
  const confirmLogout = () => {
    Alert.alert(
      "Déconnexion",
      "Êtes-vous sûr de vouloir vous déconnecter ?",
      [
        { text: "Annuler", style: "cancel" },
        { 
          text: "Déconnexion", 
          onPress: () => {
            Alert.alert('Déconnecté', 'Vous avez été déconnecté avec succès.');
            // La navigation sera gérée par l'application principale
          }, 
          style: "destructive" 
        }
      ]
    );
  };
  
  // Fonction pour afficher la confirmation de suppression du compte
  const confirmDeleteAccount = () => {
    Alert.alert(
      "Supprimer le compte",
      "Êtes-vous sûr de vouloir supprimer votre compte ? Cette action est irréversible.",
      [
        { text: "Annuler", style: "cancel" },
        { 
          text: "Supprimer", 
          onPress: () => {
            Alert.alert("Compte supprimé", "Votre compte a été supprimé avec succès.");
            navigation.navigate('Login');
          }, 
          style: "destructive" 
        }
      ]
    );
  };

  // Générer des initiales pour l'avatar
  const getInitials = (name) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase();
  };
  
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
        <Text style={styles.headerTitle}>Paramètres</Text>
      </LinearGradient>
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Section Profil */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Profil</Text>
          
          <View style={styles.profileCard}>
            <View style={styles.profileHeader}>
              <View style={styles.avatarContainer}>
                <View style={styles.avatarPlaceholder}>
                  <Text style={styles.avatarText}>{getInitials(fullName)}</Text>
                </View>
              </View>
              
              {!editingProfile ? (
                <View style={styles.profileInfo}>
                  <Text style={styles.profileName}>{fullName}</Text>
                  <Text style={styles.profileEmail}>{email}</Text>
                  <Text style={styles.profilePhone}>{phone}</Text>
                </View>
              ) : (
                <View style={styles.profileEditForm}>
                  <TextInput
                    style={styles.profileInput}
                    value={fullName}
                    onChangeText={setFullName}
                    placeholder="Nom complet"
                  />
                  <TextInput
                    style={styles.profileInput}
                    value={email}
                    onChangeText={setEmail}
                    placeholder="Email"
                    keyboardType="email-address"
                  />
                  <TextInput
                    style={styles.profileInput}
                    value={phone}
                    onChangeText={setPhone}
                    placeholder="Téléphone"
                    keyboardType="phone-pad"
                  />
                </View>
              )}
            </View>
            
            <View style={styles.profileActions}>
              {!editingProfile ? (
                <TouchableOpacity 
                  style={styles.editProfileButton}
                  onPress={() => setEditingProfile(true)}
                >
                  <Text style={styles.editProfileButtonText}>Modifier le profil</Text>
                </TouchableOpacity>
              ) : (
                <View style={styles.editProfileActions}>
                  <TouchableOpacity 
                    style={[styles.editProfileButton, styles.cancelButton]}
                    onPress={() => setEditingProfile(false)}
                  >
                    <Text style={styles.cancelButtonText}>Annuler</Text>
                  </TouchableOpacity>
                  <TouchableOpacity 
                    style={[styles.editProfileButton, styles.saveButton]}
                    onPress={saveProfileChanges}
                  >
                    <Text style={styles.saveButtonText}>Enregistrer</Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          </View>
        </View>
        
        {/* Section Apparence */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Apparence</Text>
          
          <View style={styles.settingItem}>
            <View style={styles.settingInfo}>
              <Ionicons name="moon-outline" size={24} color="#4f8cff" style={styles.settingIcon} />
              <Text style={styles.settingLabel}>Mode sombre</Text>
            </View>
            <Switch
              value={darkMode}
              onValueChange={setDarkMode}
              trackColor={{ false: '#e0e6ed', true: '#4f8cff' }}
              thumbColor="#fff"
            />
          </View>
          
          <TouchableOpacity style={styles.settingItem} onPress={showFontSizeOptions}>
            <View style={styles.settingInfo}>
              <Ionicons name="text-outline" size={24} color="#4f8cff" style={styles.settingIcon} />
              <Text style={styles.settingLabel}>Taille de police</Text>
            </View>
            <View style={styles.settingValue}>
              <Text style={styles.settingValueText}>Moyen</Text>
              <MaterialIcons name="chevron-right" size={24} color="#7b8ca6" />
            </View>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.settingItem} onPress={showLanguageOptions}>
            <View style={styles.settingInfo}>
              <Ionicons name="language-outline" size={24} color="#4f8cff" style={styles.settingIcon} />
              <Text style={styles.settingLabel}>Langue</Text>
            </View>
            <View style={styles.settingValue}>
              <Text style={styles.settingValueText}>Français</Text>
              <MaterialIcons name="chevron-right" size={24} color="#7b8ca6" />
            </View>
          </TouchableOpacity>
        </View>
        
        {/* Section Notifications */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Notifications</Text>
          
          <View style={styles.settingItem}>
            <View style={styles.settingInfo}>
              <Ionicons name="notifications-outline" size={24} color="#4f8cff" style={styles.settingIcon} />
              <Text style={styles.settingLabel}>Notifications push</Text>
            </View>
            <Switch
              value={notifications}
              onValueChange={setNotifications}
              trackColor={{ false: '#e0e6ed', true: '#4f8cff' }}
              thumbColor="#fff"
            />
          </View>
          
          <View style={styles.settingItem}>
            <View style={styles.settingInfo}>
              <Ionicons name="mail-outline" size={24} color="#4f8cff" style={styles.settingIcon} />
              <Text style={styles.settingLabel}>Notifications par email</Text>
            </View>
            <Switch
              value={emailNotifications}
              onValueChange={setEmailNotifications}
              trackColor={{ false: '#e0e6ed', true: '#4f8cff' }}
              thumbColor="#fff"
            />
          </View>
        </View>
        
        {/* Section Données */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Données et stockage</Text>
          
          <View style={styles.settingItem}>
            <View style={styles.settingInfo}>
              <Ionicons name="sync-outline" size={24} color="#4f8cff" style={styles.settingIcon} />
              <Text style={styles.settingLabel}>Synchronisation automatique</Text>
            </View>
            <Switch
              value={true}
              onValueChange={() => Alert.alert('Synchronisation', 'Paramètre de synchronisation modifié')}
              trackColor={{ false: '#e0e6ed', true: '#4f8cff' }}
              thumbColor="#fff"
            />
          </View>
          
          <TouchableOpacity style={styles.settingItem} onPress={showDataUsageOptions}>
            <View style={styles.settingInfo}>
              <Ionicons name="cellular-outline" size={24} color="#4f8cff" style={styles.settingIcon} />
              <Text style={styles.settingLabel}>Utilisation des données</Text>
            </View>
            <View style={styles.settingValue}>
              <Text style={styles.settingValueText}>Optimisé</Text>
              <MaterialIcons name="chevron-right" size={24} color="#7b8ca6" />
            </View>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.settingItem} onPress={clearCache} disabled={isLoading}>
            <View style={styles.settingInfo}>
              <Ionicons name="trash-outline" size={24} color="#4f8cff" style={styles.settingIcon} />
              <Text style={styles.settingLabel}>Vider le cache</Text>
              <Text style={styles.settingSubLabel}>Taille actuelle: {cacheSize}</Text>
            </View>
            {isLoading ? (
              <ActivityIndicator size="small" color="#4f8cff" />
            ) : (
              <MaterialIcons name="chevron-right" size={24} color="#7b8ca6" />
            )}
          </TouchableOpacity>
        </View>
        
        {/* Section Sécurité */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Sécurité</Text>
          
          <TouchableOpacity style={styles.settingItem} onPress={changePassword}>
            <View style={styles.settingInfo}>
              <Ionicons name="lock-closed-outline" size={24} color="#4f8cff" style={styles.settingIcon} />
              <Text style={styles.settingLabel}>Changer le mot de passe</Text>
            </View>
            <MaterialIcons name="chevron-right" size={24} color="#7b8ca6" />
          </TouchableOpacity>
          
          <View style={styles.settingItem}>
            <View style={styles.settingInfo}>
              <Ionicons 
                name="finger-print-outline"
                size={24} 
                color="#4f8cff" 
                style={styles.settingIcon} 
              />
              <Text style={styles.settingLabel}>
                Authentification par empreinte
              </Text>
            </View>
            <Switch
              value={biometricEnabled}
              onValueChange={toggleBiometric}
              trackColor={{ false: '#e0e6ed', true: '#4f8cff' }}
              thumbColor="#fff"
            />
          </View>
        </View>
        
        {/* Section Aide */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Aide et support</Text>
          
          <TouchableOpacity 
            style={styles.settingItem}
            onPress={() => Linking.openURL('https://support.sigap.edu/help')}
          >
            <View style={styles.settingInfo}>
              <Ionicons name="help-circle-outline" size={24} color="#4f8cff" style={styles.settingIcon} />
              <Text style={styles.settingLabel}>Centre d'aide</Text>
            </View>
            <MaterialIcons name="chevron-right" size={24} color="#7b8ca6" />
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.settingItem}
            onPress={() => Alert.alert(
              "À propos",
              "SIGAP Mobile\nVersion 1.0.0\n\nDéveloppé par l'équipe SIGAP\n\n© 2025 SIGAP. Tous droits réservés."
            )}
          >
            <View style={styles.settingInfo}>
              <Ionicons name="information-circle-outline" size={24} color="#4f8cff" style={styles.settingIcon} />
              <Text style={styles.settingLabel}>À propos</Text>
            </View>
            <MaterialIcons name="chevron-right" size={24} color="#7b8ca6" />
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.settingItem}
            onPress={() => Linking.openURL('https://sigap.edu/terms')}
          >
            <View style={styles.settingInfo}>
              <Ionicons name="document-text-outline" size={24} color="#4f8cff" style={styles.settingIcon} />
              <Text style={styles.settingLabel}>Conditions d'utilisation</Text>
            </View>
            <MaterialIcons name="chevron-right" size={24} color="#7b8ca6" />
          </TouchableOpacity>
        </View>
        
        {/* Section Compte */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Compte</Text>
          
          <TouchableOpacity style={styles.settingItem} onPress={confirmLogout}>
            <View style={styles.settingInfo}>
              <Ionicons name="log-out-outline" size={24} color="#f44336" style={styles.settingIcon} />
              <Text style={[styles.settingLabel, styles.logoutText]}>Déconnexion</Text>
            </View>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.settingItem} onPress={confirmDeleteAccount}>
            <View style={styles.settingInfo}>
              <Ionicons name="trash-outline" size={24} color="#f44336" style={styles.settingIcon} />
              <Text style={[styles.settingLabel, styles.deleteAccountText]}>Supprimer le compte</Text>
            </View>
          </TouchableOpacity>
        </View>
        
        <View style={styles.versionInfo}>
          <Text style={styles.versionText}>SIGAP Mobile</Text>
          <Text style={styles.versionNumber}>Version 1.0.0</Text>
        </View>
      </ScrollView>
      
      {/* Modal de changement de mot de passe */}
      <Modal
        visible={showPasswordModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowPasswordModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Changer le mot de passe</Text>
              <TouchableOpacity onPress={() => setShowPasswordModal(false)}>
                <Ionicons name="close" size={24} color="#333" />
              </TouchableOpacity>
            </View>
            
            <View style={styles.modalContent}>
              <TextInput
                style={styles.passwordInput}
                placeholder="Mot de passe actuel"
                secureTextEntry
                value={currentPassword}
                onChangeText={setCurrentPassword}
              />
              
              <TextInput
                style={styles.passwordInput}
                placeholder="Nouveau mot de passe"
                secureTextEntry
                value={newPassword}
                onChangeText={setNewPassword}
              />
              
              <TextInput
                style={styles.passwordInput}
                placeholder="Confirmer le nouveau mot de passe"
                secureTextEntry
                value={confirmPassword}
                onChangeText={setConfirmPassword}
              />
              
              {passwordError ? (
                <Text style={styles.errorText}>{passwordError}</Text>
              ) : null}
              
              <View style={styles.modalActions}>
                <TouchableOpacity 
                  style={[styles.modalButton, styles.cancelButton]}
                  onPress={() => setShowPasswordModal(false)}
                >
                  <Text style={styles.cancelButtonText}>Annuler</Text>
                </TouchableOpacity>
                
                <TouchableOpacity 
                  style={[styles.modalButton, styles.saveButton]}
                  onPress={saveNewPassword}
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <ActivityIndicator size="small" color="#fff" />
                  ) : (
                    <Text style={styles.saveButtonText}>Enregistrer</Text>
                  )}
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </Modal>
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
  scrollView: {
    flex: 1,
    paddingHorizontal: 16,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
    marginLeft: 4,
  },
  profileCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#b8c6db',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 2,
  },
  profileHeader: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  avatarContainer: {
    marginRight: 16,
  },
  avatarPlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#4f8cff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#fff',
    fontSize: 32,
    fontWeight: 'bold',
  },
  profileInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  profileName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  profileEmail: {
    fontSize: 14,
    color: '#7b8ca6',
    marginBottom: 4,
  },
  profilePhone: {
    fontSize: 14,
    color: '#7b8ca6',
  },
  profileEditForm: {
    flex: 1,
  },
  profileInput: {
    backgroundColor: '#f4f8fc',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 8,
    fontSize: 14,
  },
  profileActions: {
    alignItems: 'flex-start',
  },
  editProfileButton: {
    backgroundColor: '#4f8cff',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  editProfileButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  editProfileActions: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
  },
  cancelButton: {
    backgroundColor: '#f4f8fc',
    flex: 1,
    marginRight: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cancelButtonText: {
    color: '#333',
    fontWeight: 'bold',
    fontSize: 14,
  },
  saveButton: {
    flex: 1,
    marginLeft: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 8,
    shadowColor: '#b8c6db',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  settingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingIcon: {
    marginRight: 12,
  },
  settingLabel: {
    fontSize: 16,
    color: '#333',
    marginLeft: 12,
  },
  settingSubLabel: {
    fontSize: 12,
    color: '#7b8ca6',
    marginLeft: 12,
    marginTop: 2,
  },
  settingValue: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingValueText: {
    fontSize: 14,
    color: '#7b8ca6',
    marginRight: 4,
  },
  logoutText: {
    color: '#f44336',
  },
  deleteAccountText: {
    color: '#f44336',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: '85%',
    backgroundColor: '#fff',
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e6ed',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  modalContent: {
    padding: 20,
  },
  passwordInput: {
    backgroundColor: '#f0f4f8',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 16,
    fontSize: 16,
    color: '#333',
  },
  errorText: {
    color: '#f44336',
    marginBottom: 16,
    fontSize: 14,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 8,
  },
  modalButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    marginLeft: 8,
  },
  versionInfo: {
    alignItems: 'center',
    marginVertical: 24,
  },
  versionText: {
    fontSize: 14,
    color: '#7b8ca6',
    marginBottom: 4,
  },
  versionNumber: {
    fontSize: 12,
    color: '#7b8ca6',
  },
});
