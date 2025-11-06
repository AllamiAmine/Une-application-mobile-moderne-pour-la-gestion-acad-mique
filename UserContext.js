import React, { createContext, useState, useContext } from 'react';

// Création du contexte avec des valeurs par défaut
const UserContext = createContext({
  userInfo: {
    fullName: 'Ahmed Benali',
    email: 'ahmed.benali@email.com',
    phone: '06 12 34 56 78',
  },
  updateUserInfo: () => {},
});

// Création du provider qui va envelopper notre application
export const UserProvider = ({ children }) => {
  const [userInfo, setUserInfo] = useState({
    fullName: 'Ahmed Benali',
    email: 'ahmed.benali@email.com',
    phone: '06 12 34 56 78',
  });

  // Fonction pour mettre à jour les informations utilisateur
  const updateUserInfo = (newInfo) => {
    setUserInfo(prevInfo => ({ ...prevInfo, ...newInfo }));
  };

  return (
    <UserContext.Provider value={{ userInfo, updateUserInfo }}>
      {children}
    </UserContext.Provider>
  );
};

// Hook personnalisé pour utiliser le contexte
export const useUser = () => useContext(UserContext);

export default UserContext;
