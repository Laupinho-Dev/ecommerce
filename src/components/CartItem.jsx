import './CartItem.css';

const CartItem = ({ item, onRemove, onUpdateQuantity }) => {
    return (
        <div className="cart-item">
            <div className="cart-item-image">
                <span className="cart-item-emoji">{item.image}</span>
            </div>
            
            <div className="cart-item-details">
                <h4 className="cart-item-name">{item.name}</h4>
                <p className="cart-item-price">
                    R$ {item.price.toFixed(2).replace('.', ',')}
                </p>
            </div>
            
            <div className="cart-item-quantity">
                <button 
                    onClick={() => onUpdateQuantity(item.quantity - 1)}
                    className="qty-btn"
                >
                    -
                </button>
                <span className="qty-value">{item.quantity}</span>
                <button 
                    onClick={() => onUpdateQuantity(item.quantity + 1)}
                    className="qty-btn"
                >
                    +
                </button>
            </div>
            
            <div className="cart-item-total">
                R$ {(item.price * item.quantity).toFixed(2).replace('.', ',')}
            </div>
            
            <button onClick={onRemove} className="btn-remove">
                🗑️
            </button>
        </div>
    );
};

export default CartItem;
