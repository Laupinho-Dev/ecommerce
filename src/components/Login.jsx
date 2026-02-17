import { useState } from 'react';
import { useShop } from '../context/ShopContext';
import './Login.css';

const Login = ({ onClose }) => {
    const { login } = useShop();
    const [email, setEmail] = useState('');
    const [name, setName] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (!email.trim() || !name.trim()) {
            setError('Preencha todos os campos!');
            return;
        }

        login(email.trim(), name.trim());
        onClose();
    };

    return (
        <div className="login-overlay" onClick={onClose}>
            <div className="login-modal" onClick={(e) => e.stopPropagation()}>
                <button className="login-close" onClick={onClose}>×</button>
                
                <div className="login-header">
                    <span className="login-icon">🔐</span>
                    <h2>Login</h2>
                    <p>Faça login para continuar comprando</p>
                </div>

                <form onSubmit={handleSubmit} className="login-form">
                    {error && <div className="error-message">{error}</div>}
                    
                    <div className="form-group">
                        <label htmlFor="name">Nome</label>
                        <input
                            type="text"
                            id="name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Seu nome"
                            className="form-input"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="seu@email.com"
                            className="form-input"
                        />
                    </div>

                    <button type="submit" className="btn-submit">
                        Entrar 🚀
                    </button>
                </form>

                <div className="login-footer">
                    <p>Login fictício - apenas para demonstração</p>
                </div>
            </div>
        </div>
    );
};

export default Login;
