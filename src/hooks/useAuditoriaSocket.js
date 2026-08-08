import { useEffect, useRef } from 'react';
import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';


export const useAuditoriaSocket = (onNotificacion) => {
  const clientRef = useRef(null);

  useEffect(() => {
    const client = new Client({
     webSocketFactory: () => new SockJS('${import.meta.env.VITE_API_URL}/ws', null, {
        transports: ['websocket', 'xhr-streaming', 'xhr-polling']
      }),
      reconnectDelay: 5000,
      debug: (str) => {
        console.log('[STOMP]:', str); 
      },
      onConnect: () => {
        console.log('Conectado exitosamente al WebSocket de Auditoría');
        client.subscribe('/topic/auditoria', (message) => {
          const data = JSON.parse(message.body);
          onNotificacion(data);
        });
      },
      onStompError: (frame) => {
        console.error('Error STOMP:', frame.headers['message']);
      }
    });

    client.activate();
    clientRef.current = client;

    return () => {
      client.deactivate();
    };
  }, []); 
};
