import { useShop } from '../context/ShopContext';
import './Header.css';

const Header = ({ onOpenLogin, onOpenCart }) => {
    const { user, logout, getCartCount } = useShop();

    return (
        <header className="header">
            <div className="header-container">
                <div className="logo">
                    <span className="logo-icon">🛒</span>
                    <h1>Mini Shop</h1>
                </div>
                
                <nav className="nav">
                    {user ? (
                        <div className="user-menu">
                            <span className="user-name">👋 Olá, {user.name}</span>
                            <button onClick={logout} className="btn-logout">
                                Sair
                            </button>
                        </div>
                    ) : (
                        <button onClick={onOpenLogin} className="btn-login">
                            🔐 Login
                        </button>
                    )}
                    
                    <button onClick={onOpenCart} className="btn-cart">
                        🛍️ Carrinho
                        {getCartCount() > 0 && (
                            <span className="cart-badge">{getCartCount()}</span>
                        )}
                    </button>
                </nav>
            </div>
        </header>
    );
};

export default Header;
