import React, { useState } from 'react';
import { useUser } from './UserContext';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image, Switch, Dimensions } from 'react-native';
import { MaterialIcons, MaterialCommunityIcons, FontAwesome5, Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

// Pages disponibles dans le projet actuel
const menuItems = [
  { label: 'Actualités', icon: 'newspaper-outline', screen: 'Actualites' },
  { label: 'Absences', icon: 'clipboard-outline', screen: 'Absence' },
  { label: 'Emploi du Temps', icon: 'calendar', screen: 'EmploiScreen' },
  { label: 'Cours', icon: 'book-outline', screen: 'Cours' },
  { label: 'Disciplinaires', icon: 'warning-outline', screen: 'Disciplinaires' },
  { label: 'Messages', icon: 'chatbubble-outline', screen: 'Messages' },
  { label: 'Notes', icon: 'school-outline', screen: 'Notes' },
  { label: 'Calendrier', icon: 'calendar-outline', screen: 'Calendrier' },
  { label: 'Paramètres', icon: 'settings-outline', screen: 'Settings' },
];

export default function CustomDrawer({ navigation }) {
  const { userInfo } = useUser();
  const [darkMode, setDarkMode] = useState(false);
  const [activeItem, setActiveItem] = useState('Actualites');
  
  // Fonction pour basculer le mode sombre/clair
  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };
  
  // Couleurs selon le mode
  const colors = {
    background: darkMode ? '#1E1E1E' : '#FFFFFF',
    text: darkMode ? '#FFFFFF' : '#1E1E1E',
    subtext: darkMode ? '#BBBBBB' : '#757575',
    accent: '#4f8cff',
    itemBg: darkMode ? '#2D2D2D' : '#F5F5F5',
    activeItemBg: darkMode ? '#383838' : '#E3EEFE',
  };
  
  // Gérer la navigation et définir l'item actif
  const handleNavigation = (screen) => {
    setActiveItem(screen);
    navigation.navigate(screen);
  };
  
  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* En-tête du profil */}
      <View style={styles.profileSection}>
        <View style={styles.profileImageContainer}>
          <View style={styles.avatarPlaceholder}>
            <Text style={styles.avatarInitials}>{userInfo.fullName.split(' ').map(n => n[0]).join('')}</Text>
          </View>
        </View>
        <Text style={[styles.userName, { color: colors.text }]}>{userInfo.fullName}</Text>
        <Text style={[styles.userEmail, { color: colors.subtext }]}>{userInfo.email}</Text>
      </View>
      
      {/* Ligne de séparation */}
      <View style={[styles.divider, { backgroundColor: darkMode ? '#444444' : '#EEEEEE' }]} />
      
      {/* Menu items */}
      <ScrollView style={styles.menuContainer}>
        {menuItems.map((item, idx) => {
          const isActive = activeItem === item.screen;
          return (
            <TouchableOpacity
              key={idx}
              style={[
                styles.menuItem,
                { backgroundColor: isActive ? colors.activeItemBg : 'transparent' },
              ]}
              onPress={() => handleNavigation(item.screen)}
              activeOpacity={0.7}
            >
              <Ionicons 
                name={item.icon} 
                size={22} 
                color={isActive ? colors.accent : colors.subtext} 
                style={styles.menuIcon}
              />
              <Text 
                style={[
                  styles.menuLabel, 
                  { 
                    color: isActive ? colors.accent : colors.text,
                    fontWeight: isActive ? '600' : '400'
                  }
                ]}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
      
      {/* Bas du menu */}
      <View style={styles.bottomSection}>
        {/* Toggle mode sombre/clair */}
        <View style={styles.darkModeToggle}>
          <Ionicons name={darkMode ? 'moon' : 'sunny'} size={22} color={colors.subtext} />
          <Text style={[styles.darkModeText, { color: colors.text }]}>
            {darkMode ? 'Mode sombre' : 'Mode clair'}
          </Text>
          <Switch
            value={darkMode}
            onValueChange={toggleDarkMode}
            trackColor={{ false: '#767577', true: '#4f8cff' }}
            thumbColor={darkMode ? '#FFFFFF' : '#FFFFFF'}
          />
        </View>
        
        {/* Bouton de déconnexion */}
        <TouchableOpacity 
          style={styles.signOutButton}
          onPress={() => navigation.navigate('Login')}
        >
          <Text style={styles.signOutText}>Déconnexion</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const { width } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40,
  },
  profileSection: {
    alignItems: 'center',
    paddingVertical: 24,
    paddingHorizontal: 20,
  },
  profileImageContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#E3EEFE',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    overflow: 'hidden',
  },
  avatarPlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#4f8cff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarInitials: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: 'bold',
  },
  userName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
  },
  divider: {
    height: 1,
    width: '90%',
    alignSelf: 'center',
    marginVertical: 12,
  },
  menuContainer: {
    flex: 1,
    paddingTop: 12,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
    marginHorizontal: 12,
    marginVertical: 4,
  },
  menuIcon: {
    marginRight: 16,
  },
  menuLabel: {
    fontSize: 16,
  },
  bottomSection: {
    paddingHorizontal: 20,
    paddingBottom: 24,
    paddingTop: 12,
  },
  darkModeToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    marginBottom: 20,
  },
  darkModeText: {
    fontSize: 16,
    flex: 1,
    marginLeft: 16,
  },
  signOutButton: {
    backgroundColor: '#4f8cff',
    borderRadius: 30,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  signOutText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
