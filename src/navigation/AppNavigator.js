// src/navigation/AppNavigator.js
import React from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../api/firebase';
import useAuth from '../hooks/useAuth';
import AuthNavigator from './AuthNavigator';
import ClientNavigator from './ClientNavigator'; // 1. Importa el navegador del cliente
// import BackofficeNavigator from './BackofficeNavigator';

export default function AppNavigator() {
  const { user } = useAuth();
  const [userRole, setUserRole] = React.useState(null);

  React.useEffect(() => {
    if (user) {
      // Si hay un usuario, buscamos su rol en Firestore
      const getUserRole = async () => {
        const docRef = doc(db, "users", user.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setUserRole(docSnap.data().role);
        }
      };
      getUserRole();
    } else {
      setUserRole(null);
    }
  }, [user]);

  if (!user) {
    return <AuthNavigator />;
  }

  // 2. Muestra el navegador correspondiente según el rol
  if (userRole === 'cliente') {
    return <ClientNavigator />;
  }

  // if (userRole === 'empleado') {
  //   return <BackofficeNavigator />;
  // }

  // Mientras se carga el rol, no mostramos nada (o una pantalla de carga)
  return null;
}