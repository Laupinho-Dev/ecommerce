import { useState } from 'react';
import { useShop } from '../context/ShopContext';
import './Checkout.css';

const Checkout = ({ onClose }) => {
    const { cart, getCartTotal, clearCart } = useShop();
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        address: '',
        city: '',
        zip: '',
        cardNumber: '',
        cardName: '',
        expiry: '',
        cvv: ''
    });
    const [processing, setProcessing] = useState(false);
    const [completed, setCompleted] = useState(false);

    const total = getCartTotal();

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (step === 1) {
            if (!formData.name || !formData.email || !formData.address || !formData.city || !formData.zip) {
                alert('Preencha todos os campos!');
                return;
            }
            setStep(2);
        } else if (step === 2) {
            if (!formData.cardNumber || !formData.cardName || !formData.expiry || !formData.cvv) {
                alert('Preencha todos os campos do cartão!');
                return;
            }
            setStep(3);
        }
    };

    const handleConfirm = () => {
        setProcessing(true);
        
        // Simula processamento
        setTimeout(() => {
            setProcessing(false);
            setCompleted(true);
            clearCart();
        }, 2000);
    };

    if (completed) {
        return (
            <div className="checkout-overlay" onClick={onClose}>
                <div className="checkout-modal" onClick={(e) => e.stopPropagation()}>
                    <div className="checkout-success">
                        <span className="success-icon">✅</span>
                        <h2>Compra Realizada!</h2>
                        <p>Obrigado pela sua compra, {formData.name}!</p>
                        <p className="success-details">
                            Total pago: <strong>R$ {total.toFixed(2).replace('.', ',')}</strong>
                        </p>
                        <p className="success-message">
                            🎉 Seu pedido será enviado em breve!
                        </p>
                        <button onClick={onClose} className="btn-close-success">
                            Fechar
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="checkout-overlay" onClick={onClose}>
            <div className="checkout-modal" onClick={(e) => e.stopPropagation()}>
                <div className="checkout-header">
                    <h2>💳 Checkout</h2>
                    <button className="checkout-close" onClick={onClose}>×</button>
                </div>

                <div className="checkout-progress">
                    <div className={`progress-step ${step >= 1 ? 'active' : ''}`}>
                        <span>1</span>
                        <p>Endereço</p>
                    </div>
                    <div className={`progress-step ${step >= 2 ? 'active' : ''}`}>
                        <span>2</span>
                        <p>Pagamento</p>
                    </div>
                    <div className={`progress-step ${step >= 3 ? 'active' : ''}`}>
                        <span>3</span>
                        <p>Confirmação</p>
                    </div>
                </div>

                <div className="checkout-content">
                    {step === 1 && (
                        <form onSubmit={handleSubmit} className="checkout-form">
                            <h3>📍 Endereço de Entrega</h3>
                            
                            <div className="form-row">
                                <div className="form-group">
                                    <label>Nome Completo</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        placeholder="Seu nome"
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Email</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        placeholder="seu@email.com"
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Endereço</label>
                                <input
                                    type="text"
                                    name="address"
                                    value={formData.address}
                                    onChange={handleInputChange}
                                    placeholder="Rua, número, complemento"
                                />
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label>Cidade</label>
                                    <input
                                        type="text"
                                        name="city"
                                        value={formData.city}
                                        onChange={handleInputChange}
                                        placeholder="Sua cidade"
                                    />
                                </div>
                                <div className="form-group">
                                    <label>CEP</label>
                                    <input
                                        type="text"
                                        name="zip"
                                        value={formData.zip}
                                        onChange={handleInputChange}
                                        placeholder="00000-000"
                                    />
                                </div>
                            </div>

                            <button type="submit" className="btn-next">
                                Continuar para Pagamento →
                            </button>
                        </form>
                    )}

                    {step === 2 && (
                        <form onSubmit={handleSubmit} className="checkout-form">
                            <h3>💳 Informações do Cartão</h3>
                            
                            <div className="form-group">
                                <label>Número do Cartão</label>
                                <input
                                    type="text"
                                    name="cardNumber"
                                    value={formData.cardNumber}
                                    onChange={handleInputChange}
                                    placeholder="0000 0000 0000 0000"
                                    maxLength="19"
                                />
                            </div>

                            <div className="form-group">
                                <label>Nome no Cartão</label>
                                <input
                                    type="text"
                                    name="cardName"
                                    value={formData.cardName}
                                    onChange={handleInputChange}
                                    placeholder="Como está no cartão"
                                />
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label>Validade</label>
                                    <input
                                        type="text"
                                        name="expiry"
                                        value={formData.expiry}
                                        onChange={handleInputChange}
                                        placeholder="MM/AA"
                                        maxLength="5"
                                    />
                                </div>
                                <div className="form-group">
                                    <label>CVV</label>
                                    <input
                                        type="text"
                                        name="cvv"
                                        value={formData.cvv}
                                        onChange={handleInputChange}
                                        placeholder="123"
                                        maxLength="4"
                                    />
                                </div>
                            </div>

                            <div className="checkout-total">
                                <span>Total a pagar:</span>
                                <span className="total-value">R$ {total.toFixed(2).replace('.', ',')}</span>
                            </div>

                            <div className="checkout-actions">
                                <button type="button" onClick={() => setStep(1)} className="btn-back">
                                    ← Voltar
                                </button>
                                <button type="submit" className="btn-next">
                                    Revisar Pedido →
                                </button>
                            </div>
                        </form>
                    )}

                    {step === 3 && (
                        <div className="checkout-review">
                            <h3>📋 Resumo do Pedido</h3>
                            
                            <div className="review-section">
                                <h4>📍 Endereço de Entrega</h4>
                                <p>{formData.name}</p>
                                <p>{formData.address}</p>
                                <p>{formData.city} - {formData.zip}</p>
                                <p>{formData.email}</p>
                            </div>

                            <div className="review-section">
                                <h4>💳 Pagamento</h4>
                                <p>Cartão: **** **** **** {formData.cardNumber.slice(-4)}</p>
                                <p>Nome: {formData.cardName}</p>
                            </div>

                            <div className="review-section">
                                <h4>🛒 Itens</h4>
                                {cart.map(item => (
                                    <div key={item.id} className="review-item">
                                        <span>{item.image} {item.name}</span>
                                        <span>{item.quantity}x</span>
                                    </div>
                                ))}
                            </div>

                            <div className="checkout-total final">
                                <span>Total:</span>
                                <span className="total-value">R$ {total.toFixed(2).replace('.', ',')}</span>
                            </div>

                            {processing ? (
                                <div className="processing">
                                    <span className="processing-icon">⏳</span>
                                    <p>Processando pagamento...</p>
                                </div>
                            ) : (
                                <div className="checkout-actions">
                                    <button onClick={() => setStep(2)} className="btn-back">
                                        ← Voltar
                                    </button>
                                    <button onClick={handleConfirm} className="btn-confirm">
                                        Confirmar Compra 🎉
                                    </button>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Checkout;
