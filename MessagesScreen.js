import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, TextInput, Image, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons, Ionicons, FontAwesome } from '@expo/vector-icons';

// Données de démonstration pour les conversations
const initialConversations = [
  {
    id: '1',
    name: 'Prof. Rachid Benali',
    avatar: null,
    lastMessage: 'Bonjour, pourriez-vous m\'envoyer votre devoir pour lundi ?',
    time: '10:30',
    unread: 2,
    isOnline: true,
    role: 'Professeur de Mathématiques'
  },
  {
    id: '2',
    name: 'Administration',
    avatar: null,
    lastMessage: 'Rappel: La réunion des parents aura lieu le 15 juin à 18h00.',
    time: 'Hier',
    unread: 0,
    isOnline: true,
    role: 'Administration'
  },
  {
    id: '3',
    name: 'Mme. Karima Alaoui',
    avatar: null,
    lastMessage: 'Les notes du dernier contrôle sont disponibles sur votre espace.',
    time: 'Hier',
    unread: 0,
    isOnline: false,
    role: 'Professeur d\'Anglais'
  },
  {
    id: '4',
    name: 'Dr. Mohammed Hassan',
    avatar: null,
    lastMessage: 'N\'oubliez pas de préparer votre présentation pour jeudi.',
    time: 'Lun',
    unread: 1,
    isOnline: false,
    role: 'Professeur de Physique'
  },
  {
    id: '5',
    name: 'Bibliothèque',
    avatar: null,
    lastMessage: 'Votre livre est disponible à la bibliothèque.',
    time: 'Dim',
    unread: 0,
    isOnline: true,
    role: 'Service Bibliothèque'
  },
];

// Données de démonstration pour les messages d'une conversation
const demoMessages = [
  {
    id: 'm1',
    text: 'Bonjour, pourriez-vous m\'envoyer votre devoir pour lundi ?',
    sender: 'them',
    time: '10:30',
    date: 'Aujourd\'hui'
  },
  {
    id: 'm2',
    text: 'Bonjour Professeur, oui bien sûr. Je vais le terminer ce soir et vous l\'envoyer.',
    sender: 'me',
    time: '10:45',
    date: 'Aujourd\'hui'
  },
  {
    id: 'm3',
    text: 'Parfait, merci. N\'oubliez pas d\'inclure les exercices 3 et 4.',
    sender: 'them',
    time: '11:00',
    date: 'Aujourd\'hui'
  },
  {
    id: 'm4',
    text: 'D\'accord, je les inclurai. Est-ce que vous avez des conseils pour l\'exercice 4 ? J\'ai eu quelques difficultés.',
    sender: 'me',
    time: '11:15',
    date: 'Aujourd\'hui'
  },
  {
    id: 'm5',
    text: 'Pour l\'exercice 4, utilisez la formule que nous avons vue en cours la semaine dernière. N\'hésitez pas si vous avez d\'autres questions.',
    sender: 'them',
    time: '11:30',
    date: 'Aujourd\'hui'
  }
];

export default function MessagesScreen({ navigation }) {
  const [activeTab, setActiveTab] = useState('conversations');
  const [conversations, setConversations] = useState(initialConversations);
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [newMessage, setNewMessage] = useState('');
  const [messages, setMessages] = useState(demoMessages);
  const [searchQuery, setSearchQuery] = useState('');
  const [isInCall, setIsInCall] = useState(false);
  const [isInVideoCall, setIsInVideoCall] = useState(false);

  // Filtrer les conversations en fonction de la recherche
  const filteredConversations = conversations.filter(
    conv => conv.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            conv.lastMessage.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Fonction pour ouvrir une conversation
  const openConversation = (conversation) => {
    setSelectedConversation(conversation);
    setActiveTab('chat');
    
    // Marquer comme lu
    const updatedConversations = conversations.map(conv => 
      conv.id === conversation.id ? {...conv, unread: 0} : conv
    );
    setConversations(updatedConversations);
  };

  // Fonction pour revenir à la liste des conversations
  const backToConversations = () => {
    setActiveTab('conversations');
    setSelectedConversation(null);
  };

  // Fonction pour ouvrir la caméra
  const openCamera = () => {
    Alert.alert(
      "Accès à la caméra",
      "Cette fonctionnalité permettrait de prendre une photo à envoyer dans la conversation.",
      [
        { text: "OK", onPress: () => console.log("Caméra simulée") }
      ]
    );
  };
  
  // Fonction pour démarrer un appel audio
  const startCall = () => {
    Alert.alert(
      "Appel en cours",
      `Appel vers ${selectedConversation?.name}...`,
      [
        { text: "Annuler", style: "cancel" },
        { 
          text: "Démarrer l'appel", 
          onPress: () => {
            setIsInCall(true);
            setTimeout(() => {
              Alert.alert(
                "Appel en cours",
                `Appel avec ${selectedConversation?.name}`,
                [
                  { 
                    text: "Raccrocher", 
                    style: "cancel",
                    onPress: () => setIsInCall(false)
                  }
                ]
              );
            }, 1000);
          }
        }
      ]
    );
  };
  
  // Fonction pour démarrer un appel vidéo
  const startVideoCall = () => {
    Alert.alert(
      "Appel vidéo",
      `Démarrage d'un appel vidéo avec ${selectedConversation?.name}...`,
      [
        { text: "Annuler", style: "cancel" },
        { 
          text: "Démarrer la vidéo", 
          onPress: () => {
            setIsInVideoCall(true);
            setTimeout(() => {
              Alert.alert(
                "Appel vidéo en cours",
                `Appel vidéo avec ${selectedConversation?.name}`,
                [
                  { 
                    text: "Raccrocher", 
                    style: "cancel",
                    onPress: () => setIsInVideoCall(false)
                  }
                ]
              );
            }, 1000);
          }
        }
      ]
    );
  };

  // Fonction pour envoyer un nouveau message
  const sendMessage = () => {
    if (newMessage.trim() === '') return;
    
    const currentTime = new Date();
    const formattedTime = currentTime.getHours() + ':' + (currentTime.getMinutes() < 10 ? '0' : '') + currentTime.getMinutes();
    
    const newMsg = {
      id: 'm' + (messages.length + 1),
      text: newMessage,
      sender: 'me',
      time: formattedTime,
      date: 'Aujourd\'hui'
    };
    
    const updatedMessages = [...messages, newMsg];
    setMessages(updatedMessages);
    setNewMessage('');
    
    // Mettre à jour la dernière conversation avec le nouveau message
    if (selectedConversation) {
      const updatedConversations = conversations.map(conv => 
        conv.id === selectedConversation.id 
          ? {...conv, lastMessage: newMessage, time: 'À l\'instant'} 
          : conv
      );
      setConversations(updatedConversations);
    }
    
    // Simuler une réponse automatique après un délai
    setTimeout(() => {
      const autoResponses = [
        'D\'accord, merci pour l\'information.',
        'Je vais examiner cela et vous répondre bientôt.',
        'Parfait, c\'est noté !',
        'Merci pour votre message. Avez-vous d\'autres questions ?',
        'Je comprends. Pouvez-vous me donner plus de détails ?'
      ];
      
      const responseIndex = Math.floor(Math.random() * autoResponses.length);
      const responseTime = new Date();
      const formattedResponseTime = responseTime.getHours() + ':' + 
        (responseTime.getMinutes() < 10 ? '0' : '') + responseTime.getMinutes();
      
      const responseMsg = {
        id: 'm' + (updatedMessages.length + 1),
        text: autoResponses[responseIndex],
        sender: 'them',
        time: formattedResponseTime,
        date: 'Aujourd\'hui'
      };
      
      setMessages([...updatedMessages, responseMsg]);
      
      // Mettre à jour la conversation avec la réponse automatique
      if (selectedConversation) {
        const updatedConversationsWithResponse = conversations.map(conv => 
          conv.id === selectedConversation.id 
            ? {...conv, lastMessage: autoResponses[responseIndex], time: 'À l\'instant'} 
            : conv
        );
        setConversations(updatedConversationsWithResponse);
      }
    }, 2000); // Délai de 2 secondes pour la réponse automatique
  };

  // Générer des initiales pour les avatars
  const getInitials = (name) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase();
  };

  // Rendu d'un élément de conversation
  const renderConversationItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.conversationItem} 
      onPress={() => openConversation(item)}
      activeOpacity={0.7}
    >
      <View style={styles.avatarContainer}>
        {item.avatar ? (
          <Image source={{ uri: item.avatar }} style={styles.avatar} />
        ) : (
          <View style={styles.avatarPlaceholder}>
            <Text style={styles.avatarText}>{getInitials(item.name)}</Text>
          </View>
        )}
        {item.isOnline && <View style={styles.onlineIndicator} />}
      </View>
      
      <View style={styles.conversationContent}>
        <View style={styles.conversationHeader}>
          <Text style={styles.conversationName} numberOfLines={1}>{item.name}</Text>
          <Text style={styles.conversationTime}>{item.time}</Text>
        </View>
        <View style={styles.conversationFooter}>
          <Text style={styles.conversationRole} numberOfLines={1}>{item.role}</Text>
          {item.unread > 0 && (
            <View style={styles.unreadBadge}>
              <Text style={styles.unreadText}>{item.unread}</Text>
            </View>
          )}
        </View>
        <Text style={styles.conversationMessage} numberOfLines={1}>{item.lastMessage}</Text>
      </View>
    </TouchableOpacity>
  );

  // Rendu d'un message dans la conversation
  const renderMessageItem = ({ item }) => (
    <View style={[
      styles.messageContainer,
      item.sender === 'me' ? styles.myMessage : styles.theirMessage
    ]}>
      <View style={[
        styles.messageBubble,
        item.sender === 'me' ? styles.myMessageBubble : styles.theirMessageBubble
      ]}>
        <Text style={styles.messageText}>{item.text}</Text>
        <Text style={styles.messageTime}>{item.time}</Text>
      </View>
    </View>
  );

  // Rendu de l'écran des conversations
  const renderConversationsScreen = () => (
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
        <Text style={styles.headerTitle}>Messages</Text>
      </LinearGradient>
      
      {/* Barre de recherche */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#7b8ca6" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Rechercher..."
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
      
      {/* Liste des conversations */}
      {filteredConversations.length > 0 ? (
        <FlatList
          data={filteredConversations}
          renderItem={renderConversationItem}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.conversationsList}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <View style={styles.emptyState}>
          <Ionicons name="chatbubble-ellipses-outline" size={60} color="#e0e6ed" />
          <Text style={styles.emptyStateText}>Aucune conversation trouvée</Text>
        </View>
      )}
      
      {/* Bouton pour nouvelle conversation */}
      <TouchableOpacity 
        style={styles.newConversationButton} 
        activeOpacity={0.8}
        onPress={() => {
          Alert.alert(
            "Nouvelle conversation",
            "Avec qui souhaitez-vous discuter ?",
            [
              { text: "Annuler", style: "cancel" },
              { 
                text: "Créer", 
                onPress: () => {
                  const newId = 'conv_' + (conversations.length + 1);
                  const newConversation = {
                    id: newId,
                    name: 'Nouveau contact',
                    avatar: null,
                    lastMessage: 'Démarrer une nouvelle conversation...',
                    time: 'Maintenant',
                    unread: 0,
                    isOnline: true,
                    role: 'Contact'
                  };
                  
                  setConversations([newConversation, ...conversations]);
                  setSelectedConversation(newConversation);
                  setActiveTab('chat');
                  setMessages([]);
                }
              }
            ]
          );
        }}
      >
        <LinearGradient 
          colors={["#4f8cff", "#7c4dff"]} 
          style={styles.newConversationGradient}
          start={{x:0, y:0}} 
          end={{x:1, y:1}}
        >
          <MaterialIcons name="chat" size={24} color="#fff" />
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );

  // Rendu de l'écran de chat
  const renderChatScreen = () => (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : null}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
    >
      {/* En-tête de la conversation */}
      <LinearGradient colors={["#4f8cff", "#7c4dff"]} style={styles.chatHeader} start={{x:0, y:0}} end={{x:1, y:1}}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={backToConversations}
          activeOpacity={0.7}
        >
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        
        <View style={styles.chatHeaderInfo}>
          <View style={styles.chatAvatarContainer}>
            {selectedConversation?.avatar ? (
              <Image source={{ uri: selectedConversation.avatar }} style={styles.chatAvatar} />
            ) : (
              <View style={styles.chatAvatarPlaceholder}>
                <Text style={styles.chatAvatarText}>{getInitials(selectedConversation?.name || '')}</Text>
              </View>
            )}
            {selectedConversation?.isOnline && <View style={styles.chatOnlineIndicator} />}
          </View>
          
          <View style={styles.chatHeaderText}>
            <Text style={styles.chatHeaderName}>{selectedConversation?.name}</Text>
            <Text style={styles.chatHeaderStatus}>
              {selectedConversation?.isOnline ? 'En ligne' : 'Hors ligne'}
            </Text>
          </View>
        </View>
        
        <TouchableOpacity 
          style={[styles.chatHeaderAction, isInCall && styles.activeCallButton]} 
          onPress={startCall}
        >
          <Ionicons name="call" size={22} color="#fff" />
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.chatHeaderAction, isInVideoCall && styles.activeCallButton]} 
          onPress={startVideoCall}
        >
          <Ionicons name="videocam" size={22} color="#fff" />
        </TouchableOpacity>
      </LinearGradient>
      
      {/* Messages */}
      <FlatList
        data={messages}
        renderItem={renderMessageItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.messagesList}
        showsVerticalScrollIndicator={false}
        inverted={false}
      />
      
      {/* Zone de saisie */}
      <View style={styles.inputContainer}>
        <TouchableOpacity style={styles.attachButton}>
          <Ionicons name="attach" size={24} color="#7b8ca6" />
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.cameraButton} onPress={openCamera}>
          <Ionicons name="camera" size={24} color="#007AFF" />
        </TouchableOpacity>
        
        <TextInput
          style={styles.messageInput}
          placeholder="Écrivez un message..."
          value={newMessage}
          onChangeText={setNewMessage}
          multiline
          placeholderTextColor="#7b8ca6"
        />
        
        <TouchableOpacity 
          style={[
            styles.sendButton,
            newMessage.trim() === '' ? styles.sendButtonDisabled : styles.sendButtonEnabled
          ]}
          onPress={sendMessage}
          disabled={newMessage.trim() === ''}
        >
          <Ionicons name="send" size={20} color={newMessage.trim() === '' ? "#b8c6db" : "#fff"} />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );

  return activeTab === 'conversations' ? renderConversationsScreen() : renderChatScreen();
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
  conversationsList: {
    paddingHorizontal: 16,
    paddingBottom: 80,
  },
  conversationItem: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 16,
    marginBottom: 12,
    padding: 12,
    shadowColor: '#b8c6db',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 1,
  },
  avatarContainer: {
    position: 'relative',
    marginRight: 12,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  avatarPlaceholder: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#4f8cff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  onlineIndicator: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#4CAF50',
    borderWidth: 2,
    borderColor: '#fff',
  },
  conversationContent: {
    flex: 1,
  },
  conversationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 2,
  },
  conversationName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
  },
  conversationTime: {
    fontSize: 12,
    color: '#7b8ca6',
  },
  conversationFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  conversationRole: {
    fontSize: 12,
    color: '#7b8ca6',
    flex: 1,
  },
  unreadBadge: {
    backgroundColor: '#4f8cff',
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  unreadText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  conversationMessage: {
    fontSize: 14,
    color: '#7b8ca6',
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
  newConversationButton: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    shadowColor: '#4f8cff',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 8,
  },
  newConversationGradient: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  chatHeader: {
    paddingTop: 40,
    paddingBottom: 15,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    padding: 8,
    borderRadius: 8,
  },
  chatHeaderInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 8,
  },
  chatAvatarContainer: {
    position: 'relative',
    marginRight: 10,
  },
  chatAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  chatAvatarPlaceholder: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#4f8cff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  chatAvatarText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  chatOnlineIndicator: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#4CAF50',
    borderWidth: 2,
    borderColor: '#fff',
  },
  chatHeaderText: {
    flex: 1,
  },
  chatHeaderName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
  chatHeaderStatus: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
  },
  chatHeaderAction: {
    padding: 8,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  activeCallButton: {
    backgroundColor: '#4CD964',  // Couleur verte iOS pour indiquer un appel actif
    borderWidth: 1,
    borderColor: '#fff',
  },
  messagesList: {
    padding: 16,
    paddingBottom: 80,
  },
  messageContainer: {
    marginBottom: 16,
    maxWidth: '80%',
  },
  myMessage: {
    alignSelf: 'flex-end',
  },
  theirMessage: {
    alignSelf: 'flex-start',
  },
  messageBubble: {
    borderRadius: 16,
    padding: 12,
    minWidth: 80,
  },
  myMessageBubble: {
    backgroundColor: '#4f8cff',
    borderBottomRightRadius: 4,
  },
  theirMessageBubble: {
    backgroundColor: '#fff',
    borderBottomLeftRadius: 4,
    shadowColor: '#b8c6db',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 1,
  },
  messageText: {
    fontSize: 15,
    color: '#333',
    marginBottom: 4,
  },
  messageTime: {
    fontSize: 11,
    color: '#7b8ca6',
    alignSelf: 'flex-end',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    backgroundColor: '#fff',
    borderTopWidth: 0.5,
    borderTopColor: '#e0e6ed',
    marginTop: -12,
  },
  attachButton: {
    padding: 6,
    marginRight: 2,
  },
  cameraButton: {
    padding: 6,
    marginRight: 2,
    borderRadius: 20,
  },
  messageInput: {
    flex: 1,
    backgroundColor: '#f1f1f4',
    borderRadius: 18,
    paddingHorizontal: 12,
    paddingVertical: 4,
    maxHeight: 100,
    fontSize: 15,
    marginHorizontal: 6,
    height: 32,
    color: '#000',
  },
  sendButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 2,
  },
  sendButtonEnabled: {
    backgroundColor: '#4f8cff',
  },
  sendButtonDisabled: {
    backgroundColor: '#e0e6ed',
  },
});
