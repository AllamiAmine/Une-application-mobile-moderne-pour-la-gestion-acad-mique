import React, { useState } from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity, SafeAreaView, StatusBar, Platform } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { LinearGradient } from 'expo-linear-gradient';
import { UserProvider } from './UserContext';

import AbsenceScreen from './AbsenceScreen';
import ActualitesScreen from './ActualitesScreen';
import EmploiScreen from './EmploiScreen';

import NotesScreen from './NotesScreen';
import MessagesScreen from './MessagesScreen';
import SettingsScreen from './SettingsScreen';
import CoursScreen from './CoursScreen';
import DisciplinairesScreen from './DisciplinairesScreen';
import CustomDrawer from './CustomDrawer';

const Drawer = createDrawerNavigator();

// Placeholder LoginScreen component (replace with your actual implementation)
function LoginScreen() {
  return (
    <LinearGradient colors={["#f2f8fd", "#eaf3fc", "#fff"]} style={styles.gradientBg}>
      <View style={styles.logoContainer}>
        <Text style={styles.simpleTagline}>Login Screen</Text>
      </View>
    </LinearGradient>
  );
}

function WelcomeScreen({ navigation }) {
  return (
    <LinearGradient colors={["#f2f8fd", "#eaf3fc", "#fff"]} style={styles.gradientBg}>
      <View style={styles.logoContainer}>
        <Image
          source={require('./assets/logo.png')}
          style={styles.logoImage}
          resizeMode="contain"
          accessible
          accessibilityLabel="SIGAP Logo"
        />
      </View>
      <View style={[styles.bgAnimCircle, { left: 30, top: 60, opacity: 0.22, transform: [{ scale: 1.1 }] }]} />
      <View style={[styles.bgAnimCircle, { right: 10, top: 180, opacity: 0.16, transform: [{ scale: 0.8 }] }]} />
      <View style={[styles.bgAnimCircle, { left: 90, bottom: 140, opacity: 0.13, transform: [{ scale: 1.4 }] }]} />
      <Image
        source={require('./assets/image.png')}
        style={styles.illustrationTop}
        resizeMode="contain"
        accessible
        accessibilityLabel="Two cartoon students, male with laptop and glasses, female with SIGAP book"
      />
      <View style={styles.taglineWrapper}>
        <Text style={styles.simpleTagline}>
          <Text style={styles.simpleTaglineBold}>Bienvenue ! </Text>
          <Text style={styles.simpleTaglineItalic}>Accédez facilement</Text>
        </Text>
        <Text style={styles.simpleTaglineSecond}>à votre espace étudiant.</Text>
      </View>
      <TouchableOpacity style={styles.simpleButton} activeOpacity={0.88} onPress={() => navigation.navigate('Actualites')}>
        <Text style={styles.simpleButtonText}>Get Started Today</Text>
      </TouchableOpacity>
    </LinearGradient>
  );
}

export default function App() {
  const [initialRoute, setInitialRoute] = useState('Welcome');

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent={true} />
      <UserProvider>
        <NavigationContainer>
          {initialRoute === 'Welcome' ? (
            <WelcomeScreen navigation={{ navigate: (screen) => setInitialRoute(screen) }} />
          ) : (
            <Drawer.Navigator
              initialRouteName={initialRoute}
              drawerContent={(props) => <CustomDrawer {...props} />} // Le nom sera récupéré du contexte
              screenOptions={{ headerShown: false }}
            >
              <Drawer.Screen name="Actualites" component={ActualitesScreen} />
              <Drawer.Screen name="Absence" component={AbsenceScreen} />
              <Drawer.Screen name="EmploiScreen" component={EmploiScreen} />
              <Drawer.Screen name="Cours" component={CoursScreen} />
              <Drawer.Screen name="Disciplinaires" component={DisciplinairesScreen} />
              <Drawer.Screen name="Messages" component={MessagesScreen} />
              <Drawer.Screen name="Notes" component={NotesScreen} />

              <Drawer.Screen name="Settings" component={SettingsScreen} />
              {/* Add other Drawer.Screen as needed */}
              <Drawer.Screen name="Login" component={LoginScreen} />
            </Drawer.Navigator>
          )}
        </NavigationContainer>
      </UserProvider>
    </SafeAreaView>
  );
}

const PHONE_WIDTH = 320;
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
    backgroundColor: '#f4f8fc',
  },
  gradientBg: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    width: '100%',
    paddingTop: 0,
  },
  bgAnimCircle: {
    position: 'absolute',
    width: 170,
    height: 170,
    borderRadius: 85,
    backgroundColor: '#60a3fa',
    zIndex: 0,
  },
  gradientTextBg: {
    borderRadius: 18,
    paddingHorizontal: 18,
    paddingVertical: 2,
    alignSelf: 'center',
    marginBottom: 6,
    shadowColor: '#1565D8',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.16,
    shadowRadius: 8,
    elevation: 4,
  },
  welcomeTaglineCreative: {
    fontSize: 28,
    fontWeight: 'bold',
    fontFamily: '-apple-system, Roboto, Helvetica Neue, sans-serif',
    color: '#fff',
    textAlign: 'center',
    letterSpacing: 0.6,
    textShadowColor: '#1565D8',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 8,
  },
  welcomeTaglineSub: {
    fontSize: 16,
    color: '#222',
    textAlign: 'center',
    fontWeight: '500',
    marginTop: 2,
    marginBottom: 14,
    fontFamily: '-apple-system, Roboto, Helvetica Neue, sans-serif',
    opacity: 0.92,
  },
  creativeButton: {
    alignSelf: 'center',
    marginTop: 6,
    marginBottom: 14,
    width: '72%',
    borderRadius: 26,
    overflow: 'hidden',
    shadowColor: '#1565D8',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.19,
    shadowRadius: 12,
    elevation: 8,
  },
  creativeButtonBg: {
    borderRadius: 26,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  creativeButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    fontFamily: '-apple-system, Roboto, Helvetica Neue, sans-serif',
    letterSpacing: 1.1,
    textAlign: 'center',
    textShadowColor: '#1565D8',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 8,
  },
  illustrationTop: {
    width: 410,
    height: 410,
    alignSelf: 'center',
    marginTop: 30,
    marginBottom: 10,
    zIndex: 2,
  },
  logoContainer: {
    alignItems: 'center',
    marginTop: 32,
    marginBottom: 10,
    width: '100%',
    position: 'relative',
    zIndex: 2,
  },
  logoImage: {
    width: 80,
    height: 80,
    alignSelf: 'center',
    zIndex: 2,
  },
  illustration: {
    width: 420,
    height: 420,
    alignSelf: 'center',
    marginBottom: 10,
    marginTop: 16,
    zIndex: 2,
  },
  illustrationLarge: {
    width: 470,
    height: 470,
    alignSelf: 'center',
    marginBottom: 10,
    marginTop: 16,
    zIndex: 2,
  },
  taglineWrapper: {
    marginTop: 0,
    marginBottom: 16,
    alignItems: 'center',
  },
  simpleTagline: {
    fontSize: 22,
    color: '#111',
    textAlign: 'center',
    fontFamily: '-apple-system, Roboto, Helvetica Neue, sans-serif',
    marginBottom: 2,
    lineHeight: 28,
  },
  simpleTaglineBold: {
    fontWeight: 'bold',
    color: '#111',
  },
  simpleTaglineItalic: {
    fontStyle: 'italic',
    color: '#111',
  },
  simpleTaglineSecond: {
    fontSize: 20,
    color: '#111',
    textAlign: 'center',
    fontFamily: '-apple-system, Roboto, Helvetica Neue, sans-serif',
    marginBottom: 18,
    lineHeight: 26,
  },
  simpleButton: {
    width: '90%',
    alignSelf: 'center',
    backgroundColor: '#2376fc',
    borderRadius: 14,
    paddingVertical: 13,
    marginTop: 12,
    marginBottom: 18,
  },
  simpleButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    fontFamily: '-apple-system, Roboto, Helvetica Neue, sans-serif',
    letterSpacing: 0.3,
  },
  welcomeTagline: {
    fontSize: 18,
    color: '#222',
    textAlign: 'center',
    fontWeight: '500',
    letterSpacing: 0.1,
    fontFamily: '-apple-system, Roboto, Helvetica Neue, sans-serif',
    marginHorizontal: 10,
  },
  taglineText: {
    fontSize: 20,
    color: '#222',
    textAlign: 'center',
    fontWeight: '400',
  },
  taglineHighlight: {
    color: '#1565D8',
    fontWeight: 'bold',
    fontStyle: 'italic',
    textDecorationLine: 'underline',
    fontSize: 20,
  },
  taglineSub: {
    fontSize: 15,
    color: '#888',
    textAlign: 'center',
    marginTop: 2,
    fontWeight: '400',
  },
  absoluteButton: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 60,
    alignItems: 'center',
    zIndex: 10,
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#2D8EFF',
    borderRadius: 28,
    paddingVertical: 14,
    paddingHorizontal: 44,
    shadowColor: '#1565D8',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.17,
    shadowRadius: 12,
    elevation: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 0.5,
    textAlign: 'center',
  },
});