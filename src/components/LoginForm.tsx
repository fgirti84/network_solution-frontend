import { useState } from "react";
import { api } from "../api/client";

interface LoginFormProps {
  onLogin: () => void;
}

export function LoginForm({ onLogin }: LoginFormProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    
    setLoading(true);

    try 
    {
      const res = await api.login({ username, password });
      localStorage.setItem("token", res.token);
      onLogin();
    } 
    catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Login failed");
    } 
    finally {
      setLoading(false);
    }

  };

  return (
    <div className="login-form">
      <h2>Вход администратора</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Логин"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Пароль"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {error && <div className="error-msg">{error}</div>}

        <button type="submit" disabled={loading}>
          {loading ? "Вход..." : "Войти"}
        </button>

      </form>
    </div>
  );
}
