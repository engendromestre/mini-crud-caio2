import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function Home() {
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();
  
const handleLogout = async () => {
  try {
    await api.post("/auth/logout");
    logout(); // limpa o estado local
    navigate("/login"); // redireciona para login
  } catch (error) {
    console.error("Erro ao fazer logout:", error);
  }
};

  return (
    <div>
      <h2>Área Protegida</h2>
      <p>Bem-vindo à dashboard!</p>
      <button onClick={handleLogout}>Sair</button>
    </div>
  );
}
