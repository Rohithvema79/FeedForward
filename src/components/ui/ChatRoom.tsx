'use client';
import { useState, useEffect, useRef } from 'react';
import { useAppStore, ChatMessage, WebRTCSignal } from '@/store/appStore';
import { Button } from '@/components/ui';

interface ChatRoomProps {
  listingId: string;
}

export function ChatRoom({ listingId }: ChatRoomProps) {
  const { user, chatMessages, webrtcSignals, addChatMessage, addWebRTCSignal } = useAppStore();
  const [text, setText] = useState('');
  const [inCall, setInCall] = useState(false);
  
  const localVideoRef = useRef<HTMLVideoElement>(null);
  const remoteVideoRef = useRef<HTMLVideoElement>(null);
  const peerConnection = useRef<RTCPeerConnection | null>(null);
  const localStream = useRef<MediaStream | null>(null);

  const messages = chatMessages[listingId] || [];
  const signals = webrtcSignals[listingId] || [];
  const processedSignals = useRef<Set<string>>(new Set());

  const handleSend = () => {
    if (!text.trim()) return;
    const msg: ChatMessage = {
      id: Math.random().toString(36).substr(2, 9),
      senderId: user.id,
      senderName: user.name,
      text: text.trim(),
      timestamp: Date.now(),
    };
    addChatMessage(listingId, msg);
    setText('');
  };

  const initWebRTC = async (isInitiator: boolean) => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      localStream.current = stream;
      if (localVideoRef.current) {
        localVideoRef.current.srcObject = stream;
      }
      setInCall(true);

      const pc = new RTCPeerConnection({
        iceServers: [{ urls: 'stun:stun.l.google.com:19302' }],
      });
      peerConnection.current = pc;

      stream.getTracks().forEach((track) => pc.addTrack(track, stream));

      pc.ontrack = (event) => {
        if (remoteVideoRef.current) {
          remoteVideoRef.current.srcObject = event.streams[0];
        }
      };

      pc.onicecandidate = (event) => {
        if (event.candidate) {
          const sig: WebRTCSignal = { type: 'candidate', payload: event.candidate, senderId: user.id };
          addWebRTCSignal(listingId, sig);
        }
      };

      if (isInitiator) {
        const offer = await pc.createOffer();
        await pc.setLocalDescription(offer);
        const sig: WebRTCSignal = { type: 'offer', payload: offer, senderId: user.id };
        addWebRTCSignal(listingId, sig);
      }
    } catch (err) {
      console.error('Error accessing media devices.', err);
      alert('Could not access camera/microphone.');
    }
  };

  useEffect(() => {
    const processSignals = async () => {
      const pc = peerConnection.current;
      for (const sig of signals) {
        const sigId = JSON.stringify(sig);
        if (sig.senderId === user.id || processedSignals.current.has(sigId)) continue;
        processedSignals.current.add(sigId);

        if (sig.type === 'offer') {
          if (!pc) await initWebRTC(false); // start call to receive
          const currentPc = peerConnection.current;
          if (currentPc) {
            await currentPc.setRemoteDescription(new RTCSessionDescription(sig.payload));
            const answer = await currentPc.createAnswer();
            await currentPc.setLocalDescription(answer);
            addWebRTCSignal(listingId, { type: 'answer', payload: answer, senderId: user.id });
          }
        } else if (sig.type === 'answer' && pc) {
          await pc.setRemoteDescription(new RTCSessionDescription(sig.payload));
        } else if (sig.type === 'candidate' && pc) {
          await pc.addIceCandidate(new RTCIceCandidate(sig.payload));
        }
      }
    };
    processSignals();
  }, [signals, listingId, user.id, addWebRTCSignal]);

  const endCall = () => {
    if (localStream.current) {
      localStream.current.getTracks().forEach((track) => track.stop());
    }
    if (peerConnection.current) {
      peerConnection.current.close();
      peerConnection.current = null;
    }
    setInCall(false);
  };

  return (
    <div className="flex flex-col h-[400px] border border-[#e8e8e4] rounded-[12px] bg-[#fdfdfc] overflow-hidden shadow-sm mt-4">
      {inCall && (
        <div className="flex bg-black relative h-[200px]">
          <video
            ref={remoteVideoRef}
            autoPlay
            playsInline
            className="w-full h-full object-cover"
          />
          <video
            ref={localVideoRef}
            autoPlay
            playsInline
            muted
            className="absolute bottom-2 right-2 w-24 h-32 object-cover rounded-md border-2 border-white"
          />
          <button
            onClick={endCall}
            className="absolute bottom-2 left-2 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold"
          >
            End Call
          </button>
        </div>
      )}
      
      {!inCall && (
        <div className="p-3 bg-[#E1F5EE] border-b border-[#d4eee3] flex justify-between items-center">
          <span className="text-[13px] font-medium text-[#085041]">Direct Contact</span>
          <Button variant="primary" size="sm" onClick={() => initWebRTC(true)}>
            Start Video Call
          </Button>
        </div>
      )}

      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-2 bg-[#faf9f6]">
        {messages.map((m) => {
          const isMe = m.senderId === user.id;
          return (
            <div key={m.id} className={`flex flex-col max-w-[80%] ${isMe ? 'self-end items-end' : 'self-start items-start'}`}>
              <span className="text-[10px] text-[#aaa89e] mb-0.5">{m.senderName}</span>
              <div className={`px-3 py-2 rounded-[12px] text-[13px] ${isMe ? 'bg-[#1D9E75] text-white rounded-tr-none' : 'bg-white border border-[#e8e8e4] text-[#1a1a18] rounded-tl-none'}`}>
                {m.text}
              </div>
            </div>
          );
        })}
      </div>

      <div className="p-3 bg-white border-t border-[#e8e8e4] flex gap-2">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Type a message..."
          className="flex-1 px-3 py-2 text-[13px] rounded-[8px] border border-[#e8e8e4] focus:outline-none focus:border-[#1D9E75] bg-[#faf9f6]"
        />
        <Button variant="primary" onClick={handleSend} disabled={!text.trim()}>
          Send
        </Button>
      </div>
    </div>
  );
}
