import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Socket } from 'socket.io-client';

interface Order {
  id: string;
  status: string;
  items: any[];
  final_price: number;
  currency: string;
  expires_at: string;
  qr_token: string;
  business: { name: string; logo_url?: string };
  events: any[];
}

interface Wallet {
  id: string;
  type: string;
  currency: string;
  balance: number;
  held_balance: number;
}

interface AppState {
  // Orders
  currentOrder: Order | null;
  orderHistory: Order[];
  
  // Wallet
  wallets: Wallet[];
  
  // Socket
  socket: Socket | null;
  
  // UI
  isLoading: boolean;
  error: string | null;
  
  // Actions
  setCurrentOrder: (order: Order | null) => void;
  addOrderToHistory: (order: Order) => void;
  setWallets: (wallets: Wallet[]) => void;
  setSocket: (socket: Socket | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  clearError: () => void;
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      currentOrder: null,
      orderHistory: [],
      wallets: [],
      socket: null,
      isLoading: false,
      error: null,
      
      setCurrentOrder: (order) => set({ currentOrder: order }),
      addOrderToHistory: (order) => set((state) => ({ 
        orderHistory: [order, ...state.orderHistory].slice(0, 50) 
      })),
      setWallets: (wallets) => set({ wallets }),
      setSocket: (socket) => set({ socket }),
      setLoading: (isLoading) => set({ isLoading }),
      setError: (error) => set({ error }),
      clearError: () => set({ error: null }),
    }),
    {
      name: 'nexored-pwa-storage',
      partialize: (state) => ({ 
        orderHistory: state.orderHistory,
        wallets: state.wallets,
      }),
    }
  )
);