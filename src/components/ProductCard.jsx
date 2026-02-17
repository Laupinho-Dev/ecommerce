import { useShop } from '../context/ShopContext';
import './ProductCard.css';

const ProductCard = ({ product }) => {
    const { addToCart } = useShop();

    const handleAddToCart = () => {
        addToCart(product);
    };

    return (
        <div className="product-card">
            <div className="product-image">
                <span className="product-emoji">{product.image}</span>
            </div>
            
            <div className="product-category">{product.category}</div>
            
            <h3 className="product-name">{product.name}</h3>
            
            <p className="product-description">{product.description}</p>
            
            <div className="product-footer">
                <span className="product-price">
                    R$ {product.price.toFixed(2).replace('.', ',')}
                </span>
                <button onClick={handleAddToCart} className="btn-add-cart">
                    Adicionar ao Carrinho 🛒
                </button>
            </div>
        </div>
    );
};

export default ProductCard;
