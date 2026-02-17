import ProductCard from './ProductCard';
import './ProductList.css';

const products = [
    {
        id: 1,
        name: 'Smartphone XYZ',
        price: 1999.99,
        image: '📱',
        description: 'Smartphone de última geração com câmera 48MP',
        category: 'Eletrônicos'
    },
    {
        id: 2,
        name: 'Notebook Pro',
        price: 4599.99,
        image: '💻',
        description: 'Notebook potente para trabalho e jogos',
        category: 'Eletrônicos'
    },
    {
        id: 3,
        name: 'Headphone Wireless',
        price: 299.99,
        image: '🎧',
        description: 'Som de alta qualidade com cancelamento de ruído',
        category: 'Áudio'
    },
    {
        id: 4,
        name: 'Smartwatch Fit',
        price: 599.99,
        image: '⌚',
        description: 'Relógio inteligente com monitor de saúde',
        category: 'Wearables'
    },
    {
        id: 5,
        name: 'Câmera 4K',
        price: 3299.99,
        image: '📷',
        description: 'Câmera profissional para fotos e vídeos',
        category: 'Fotografia'
    },
    {
        id: 6,
        name: 'Teclado Mecânico',
        price: 449.99,
        image: '⌨️',
        description: 'Teclado gamer com switches RGB',
        category: 'Acessórios'
    },
    {
        id: 7,
        name: 'Mouse Gamer',
        price: 199.99,
        image: '🖱️',
        description: 'Mouse de alta precisão para jogos',
        category: 'Acessórios'
    },
    {
        id: 8,
        name: 'Monitor 27"',
        price: 1299.99,
        image: '🖥️',
        description: 'Monitor 4K IPS para profissionais',
        category: 'Eletrônicos'
    }
];

const ProductList = () => {
    return (
        <div className="product-list">
            <div className="products-header">
                <h2>🛍️ Nossos Produtos</h2>
                <p>Confira nossas ofertas imperdíveis!</p>
            </div>
            
            <div className="products-grid">
                {products.map(product => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    );
};

export default ProductList;
