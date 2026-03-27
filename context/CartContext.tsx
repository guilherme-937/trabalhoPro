import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';

// Base de dados fornecida
export const produtos = [
  { id: '1', nome: 'Notebook', preco: 3000 },
  { id: '2', nome: 'Mouse', preco: 100 },
  { id: '3', nome: 'Teclado', preco: 200 },
];

type Product = typeof produtos[0];

interface CartContextData {
  cart: Product[];
  addToCart: (product: Product) => void;
  total: number;
}

// 1. useContext: Preparando o terreno para o carrinho global
const CartContext = createContext<CartContextData>({} as CartContextData);

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [cart, setCart] = useState<Product[]>([]);

  // 3. useCallback: Função addToCart otimizada
  // O hook evita que a função seja recriada a cada renderização do Provider
  const addToCart = useCallback((product: Product) => {
    setCart((prevCart) => [...prevCart, product]);
  }, []);

  // 4. useMemo: Calcular total do carrinho
  // Só recalcula o total quando o array 'cart' sofre alguma alteração
  const total = useMemo(() => {
    return cart.reduce((acumulador, item) => acumulador + item.preco, 0);
  }, [cart]);

  return (
    <CartContext.Provider value={{ cart, addToCart, total }}>
      {children}
    </CartContext.Provider>
  );
};

// Hook customizado para facilitar a chamada do contexto nos componentes
export const useCart = () => useContext(CartContext);