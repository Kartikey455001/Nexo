import { io, Socket } from 'socket.io-client';

let socket: Socket | null = null;

const setSocketAuthToken = (target: Socket, token: string | null) => {
  const currentAuth = target.auth;
  const auth =
    currentAuth && typeof currentAuth === "object"
      ? (currentAuth as Record<string, unknown>)
      : {};
  target.auth = { ...auth, token };
};

export const getSocket = (): Socket => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('nexo_token') : null;
  const rawApiUrl = process.env.NEXT_PUBLIC_API_URL || 'https://nexo-t5cj.onrender.com';
  const cleanUrl = rawApiUrl.replace(/\/$/, '');

  if (!socket) {
    // NestJS PresenceGateway is mounted on '/presence' namespace
    socket = io(`${cleanUrl}/presence`, {
      autoConnect: true,
      transports: ['websocket', 'polling'],
      auth: {
        token: token,
      },
    });
  } else if (token && socket.auth && typeof socket.auth === 'object') {
    setSocketAuthToken(socket, token);
  }

  if (socket && !socket.connected && typeof window !== 'undefined' && token) {
    socket.connect();
  }

  return socket;
};

export const connectSocket = () => {
  const s = getSocket();
  const token = typeof window !== 'undefined' ? localStorage.getItem('nexo_token') : null;
  setSocketAuthToken(s, token);

  if (!s.connected && token) {
    s.connect();
  }
  return s;
};

export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};
