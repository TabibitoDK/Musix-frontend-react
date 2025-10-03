import { useState, useRef, useCallback } from "react";

// A custom hook to encapsulate the Web Audio API logic for creating and managing an audio graph.
export const useAudioGraph = () => {
  // State to track if the audio context is initialized and ready.
  const [isReady, setIsReady] = useState(false);
  // A ref to hold the AudioContext instance, which is the core of the Web Audio API.
  const audioContextRef = useRef<AudioContext | null>(null);
  // A ref to hold the GainNode, which allows for volume control.
  const gainNodeRef = useRef<GainNode | null>(null);

  // The connect function initializes the audio context and sets up the audio graph.
  const connect = useCallback(async () => {
    // Create a new AudioContext.
    const context = new AudioContext();
    audioContextRef.current = context;

    try {
      // Request microphone access from the user.
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      // Create a source node from the microphone input stream.
      const source = context.createMediaStreamSource(stream);
      // Create a GainNode for volume control.
      const gainNode = context.createGain();
      gainNodeRef.current = gainNode;

      // Connect the audio graph: source -> gain -> destination (speakers).
      source.connect(gainNode);
      gainNode.connect(context.destination);

      // Update the state to indicate that the audio graph is ready.
      setIsReady(true);
    } catch (error) {
      // Log any errors that occur during the setup process.
      console.error("Error setting up audio graph:", error);
    }
  }, []);

  // The setGain function updates the gain value of the GainNode.
  const setGain = useCallback((value: number) => {
    if (gainNodeRef.current) {
      // The gain value is updated via the 'gain' AudioParam.
      gainNodeRef.current.gain.setValueAtTime(
        value,
        audioContextRef.current!.currentTime
      );
    }
  }, []);

  // The hook returns the connection status and the functions to interact with the audio graph.
  return { isReady, connect, setGain };
};