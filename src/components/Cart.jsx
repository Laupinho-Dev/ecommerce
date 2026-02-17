import { useShop } from '../context/ShopContext';
import CartItem from './CartItem';
import './Cart.css';

const Cart = ({ onClose, onCheckout }) => {
    const { cart, removeFromCart, updateQuantity, getCartTotal, clearCart } = useShop();

    const total = getCartTotal();

    const handleCheckout = () => {
        if (cart.length === 0) {
            alert('Seu carrinho está vazio!');
            return;
        }
        onCheckout();
    };

    const handleClearCart = () => {
        if (window.confirm('Tem certeza que deseja esvaziar o carrinho?')) {
            clearCart();
        }
    };

    return (
        <div className="cart-overlay" onClick={onClose}>
            <div className="cart-modal" onClick={(e) => e.stopPropagation()}>
                <div className="cart-header">
                    <h2>🛍️ Seu Carrinho</h2>
                    <button className="cart-close" onClick={onClose}>×</button>
                </div>

                <div className="cart-content">
                    {cart.length === 0 ? (
                        <div className="cart-empty">
                            <span className="cart-empty-icon">🛒</span>
                            <h3>Carrinho vazio</h3>
                            <p>Adicione alguns produtos incríveis!</p>
                        </div>
                    ) : (
                        <>
                            <div className="cart-items">
                                {cart.map(item => (
                                    <CartItem
                                        key={item.id}
                                        item={item}
                                        onRemove={() => removeFromCart(item.id)}
                                        onUpdateQuantity={(qty) => updateQuantity(item.id, qty)}
                                    />
                                ))}
                            </div>

                            <div className="cart-summary">
                                <div className="cart-total">
                                    <span>Total:</span>
                                    <span className="cart-total-value">
                                        R$ {total.toFixed(2).replace('.', ',')}
                                    </span>
                                </div>
                                
                                <div className="cart-actions">
                                    <button onClick={handleClearCart} className="btn-clear">
                                        Limpar Carrinho
                                    </button>
                                    <button onClick={handleCheckout} className="btn-checkout">
                                        Finalizar Compra 🚀
                                    </button>
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Cart;
