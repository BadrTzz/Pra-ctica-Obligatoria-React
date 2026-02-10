import { createContext, useContext, useState } from "react";
import { jwtDecode } from "jwt-decode";
// creamos el contexto de autentificacion
const AuthContext = createContext();
//  lo que envuelve la aplicacion para proporcionar el contexto a todos los componentes
export const AuthProvider = ({ children }) => {
    //estado para almacenar la informacion del usuario, inicialmente es null porque no hay ningun usuario logueado
  const [user, setUser] = useState(null);
    // funcion para iniciar sesion 
  const login = (credential) => {
    //si no  hay credencial no hacemos nada
    if (!credential) return;
    // decodificamos el token para obtener la informacion del usuario
    const decoded = jwtDecode(credential);
    //guardamos la informacion del usuario en el estado, esto es lo que nos permite mostrar su nombre y foto en la app
    setUser({
      name: decoded.name,
      email: decoded.email,
      picture: decoded.picture,
    });
  };
  // funcion para cerrar sesion
  const logout = () => {
    setUser(null);
  };
  // devolvemos el contexto a toda la app 
  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
//hook para usar el contexto facilmente
export const useAuth = () => useContext(AuthContext);
