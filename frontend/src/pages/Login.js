import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { AuthContext } from "../context/AuthContext";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const handleLogin = async () => {
    try {
      const response = await api.post(
        "/auth/login",
        { email, password },
        { withCredentials: true } // IMPORTANTE: envia/recebe cookies
      );

      login(response.data.user); // agora só salva o user
      setMsg(response.data.message);
      navigate("/");
    } catch (error) {
      setMsg(
        "Erro ao fazer login: " +
          (error.response?.data?.message || error.message)
      );
    }
  };


  return (
    <div>
      <h2>Login</h2>
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="Senha"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={handleLogin}>Entrar</button>
      {msg && <p>{msg}</p>}
    </div>
  );
}
