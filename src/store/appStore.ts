import { create } from 'zustand';
import { FoodListing, User, Notification } from '@/types';
import { MOCK_USER, MOCK_LISTINGS, MOCK_MY_LISTINGS, MOCK_NOTIFICATIONS } from '@/lib/mockData';

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  text: string;
  timestamp: number;
}

export interface WebRTCSignal {
  type: 'offer' | 'answer' | 'candidate';
  payload: any;
  senderId: string;
}

interface AppState {
  user: User;
  listings: FoodListing[];
  myListings: FoodListing[];
  notifications: Notification[];
  acceptedListings: Set<string>;
  acknowledgedListings: Set<string>;
  
  // New state for Chat and WebRTC
  chatMessages: Record<string, ChatMessage[]>;
  webrtcSignals: Record<string, WebRTCSignal[]>;

  acceptListing: (listingId: string) => void;
  acknowledgeListing: (listingId: string) => void;
  addListing: (listing: FoodListing) => void;
  deleteListing: (listingId: string) => void;
  dismissNotification: (notifId: string) => void;

  addChatMessage: (listingId: string, message: ChatMessage, broadcast?: boolean) => void;
  addWebRTCSignal: (listingId: string, signal: WebRTCSignal, broadcast?: boolean) => void;
}

let channel: BroadcastChannel | null = null;
if (typeof window !== 'undefined') {
  channel = new BroadcastChannel('feedforward-sync');
}

export const useAppStore = create<AppState>((set, get) => {
  if (channel) {
    channel.onmessage = (event) => {
      const { type, payload } = event.data;
      if (type === 'ADD_CHAT_MESSAGE') {
        get().addChatMessage(payload.listingId, payload.message, false);
      } else if (type === 'ADD_WEBRTC_SIGNAL') {
        get().addWebRTCSignal(payload.listingId, payload.signal, false);
      } else if (type === 'ACCEPT_LISTING') {
        get().acceptListing(payload.listingId, false);
      }
    };
  }

  return {
    user: MOCK_USER,
    listings: MOCK_LISTINGS,
    myListings: MOCK_MY_LISTINGS,
    notifications: MOCK_NOTIFICATIONS,
    acceptedListings: new Set(),
    acknowledgedListings: new Set(),
    chatMessages: {},
    webrtcSignals: {},

    acceptListing: (listingId, broadcast = true) => {
      if (broadcast && channel) channel.postMessage({ type: 'ACCEPT_LISTING', payload: { listingId } });
      set((state) => {
        const newAccepted = new Set(state.acceptedListings);
        newAccepted.add(listingId);
        const updatedListings = state.listings.map((l) =>
          l.id === listingId ? { ...l, status: 'accepted' as const, acceptedBy: state.user.name, acceptedAt: new Date() } : l
        );
        const updatedNotifs = state.notifications.map((n) =>
          n.listingId === listingId ? { ...n, listing: { ...n.listing, status: 'accepted' as const } } : n
        );
        return { acceptedListings: newAccepted, listings: updatedListings, notifications: updatedNotifs };
      });
    },

    acknowledgeListing: (listingId) => {
      set((state) => {
        const newAck = new Set(state.acknowledgedListings);
        newAck.add(listingId);
        const updatedListings = state.listings.map((l) =>
          l.id === listingId ? { ...l, status: 'delivered' as const, deliveredAt: new Date() } : l
        );
        return { acknowledgedListings: newAck, listings: updatedListings };
      });
    },

    addListing: (listing) => {
      set((state) => ({
        listings: [listing, ...state.listings],
        myListings: [listing, ...state.myListings],
      }));
    },

    deleteListing: (listingId) => {
      set((state) => ({
        myListings: state.myListings.filter((l) => l.id !== listingId),
        listings: state.listings.filter((l) => l.id !== listingId),
      }));
    },

    dismissNotification: (notifId) => {
      set((state) => ({
        notifications: state.notifications.filter((n) => n.id !== notifId),
      }));
    },

    addChatMessage: (listingId, message, broadcast = true) => {
      if (broadcast && channel) {
        channel.postMessage({ type: 'ADD_CHAT_MESSAGE', payload: { listingId, message } });
      }
      set((state) => ({
        chatMessages: {
          ...state.chatMessages,
          [listingId]: [...(state.chatMessages[listingId] || []), message],
        },
      }));
    },

    addWebRTCSignal: (listingId, signal, broadcast = true) => {
      if (broadcast && channel) {
        channel.postMessage({ type: 'ADD_WEBRTC_SIGNAL', payload: { listingId, signal } });
      }
      set((state) => ({
        webrtcSignals: {
          ...state.webrtcSignals,
          [listingId]: [...(state.webrtcSignals[listingId] || []), signal],
        },
      }));
    },
  };
});
