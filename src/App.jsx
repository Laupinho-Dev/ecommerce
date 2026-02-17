import { useState } from 'react';
import { ShopProvider } from './context/ShopContext';
import Header from './components/Header';
import ProductList from './components/ProductList';
import Login from './components/Login';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import './App.css';

function App() {
    const [showLogin, setShowLogin] = useState(false);
    const [showCart, setShowCart] = useState(false);
    const [showCheckout, setShowCheckout] = useState(false);

    const handleOpenCheckout = () => {
        setShowCart(false);
        setShowCheckout(true);
    };

    const handleCloseCheckout = () => {
        setShowCheckout(false);
    };

    return (
        <ShopProvider>
            <div className="app">
                <Header 
                    onOpenLogin={() => setShowLogin(true)}
                    onOpenCart={() => setShowCart(true)}
                />
                
                <main className="main">
                    <ProductList />
                </main>

                <footer className="footer">
                    <p>Feito com 💜 por Paulo Henrique | Mini E-commerce Demo</p>
                </footer>

                {showLogin && <Login onClose={() => setShowLogin(false)} />}
                {showCart && <Cart onClose={() => setShowCart(false)} onCheckout={handleOpenCheckout} />}
                {showCheckout && <Checkout onClose={handleCloseCheckout} />}
            </div>
        </ShopProvider>
    );
}

export default App;
