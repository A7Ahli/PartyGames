'use client';
import { create } from 'zustand';
import { io, Socket } from 'socket.io-client';
import type { RoomState } from './types';

type Store = {
  socket: Socket | null;
  state: RoomState | null;
  connect: () => Socket;
  setState: (s: RoomState) => void;
};

export const useSocketStore = create<Store>((set, get) => ({
  socket: null,
  state: null,
  connect: () => {
    const current = get().socket;
    if (current) return current;
    const socket = io();
    socket.on('room:state', (s: RoomState) => set({ state: s }));
    set({ socket });
    return socket;
  },
  setState: (state) => set({ state })
}));
