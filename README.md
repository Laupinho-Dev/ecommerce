# 🛒 Mini E-commerce

Um e-commerce completo feito em React com Context API para demonstração de portfólio.

## ✨ Funcionalidades

- 🛍️ **Lista de Produtos** - 8 produtos com categorias variadas
- 🛒 **Carrinho Funcional** - Adicionar, remover e atualizar quantidades
- 💰 **Cálculo de Total** - Atualização automática do valor total
- 🔐 **Login Fake** - Sistema de autenticação simulado
- 💳 **Checkout Simulado** - Processo de compra em 3 etapas
  - Endereço de entrega
  - Informações de pagamento
  - Confirmação do pedido
- 💾 **Persistência** - Carrinho e usuário salvos no localStorage
- 📱 **Responsivo** - Funciona em desktop e mobile

## 🚀 Tecnologias

- React 18
- Context API (gerenciamento de estado)
- CSS3 com animações
- LocalStorage (persistência)

## 📦 Instalação

```bash
cd mini-ecommerce
npm install
npm run dev
```

## 🎯 Como Usar

1. **Navegue pelos produtos** e clique em "Adicionar ao Carrinho"
2. **Faça login** (opcional) clicando no botão "🔐 Login"
3. **Abra o carrinho** clicando em "🛍️ Carrinho"
4. **Ajuste quantidades** ou remova itens
5. **Finalize a compra** clicando em "Finalizar Compra"
6. **Preencha o checkout** em 3 etapas
7. **Confirme o pedido** e veja a mensagem de sucesso!

## 📁 Estrutura

```
src/
├── components/
│   ├── Header.jsx          # Header com navegação
│   ├── ProductList.jsx     # Lista de produtos
│   ├── ProductCard.jsx     # Card individual
│   ├── Cart.jsx            # Modal do carrinho
│   ├── CartItem.jsx        # Item do carrinho
│   ├── Login.jsx           # Modal de login
│   └── Checkout.jsx        # Checkout em 3 etapas
├── context/
│   └── ShopContext.jsx     # Context API global
├── App.jsx                 # Componente principal
└── App.css                 # Estilos globais
```

## 🎨 Design

- Gradientes modernos (roxo/azul)
- Animações suaves
- Cards com hover effects
- Modais com backdrop
- Totalmente responsivo

## 📝 Notas

- Este é um projeto de **demonstração** para portfólio
- O checkout é **simulado** - nenhum dado real é processado
- Os dados são salvos apenas no **localStorage** do navegador

---

Feito com 💜 por Paulo Henrique
