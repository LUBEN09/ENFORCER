import React, { useState, useEffect, useRef } from 'react';
import { X, Pause, Lock, Activity, Camera, Volume2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Screen } from '../App';
import * as tf from '@tensorflow/tfjs';
import * as poseDetection from '@tensorflow-models/pose-detection';

export default function AIVerification({ navigate }: { navigate: (s: Screen) => void, key?: string }) {
  const [reps, setReps] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [stanceFeedback, setStanceFeedback] = useState<string | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [currentSpeech, setCurrentSpeech] = useState<string | null>(null);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const requestRef = useRef<number>(null);
  const detectorRef = useRef<poseDetection.PoseDetector | null>(null);
  const squatStateRef = useRef<'up' | 'down'>('up');
  const prevHipYRef = useRef<number>(0);
  const lastSpokenRef = useRef<{ text: string, time: number }>({ text: '', time: 0 });

  const speak = (text: string, priority: boolean = false) => {
    if (!('speechSynthesis' in window)) return;

    const now = Date.now();
    // Throttle same message to once every 5 seconds, unless it's priority
    if (!priority && lastSpokenRef.current.text === text && now - lastSpokenRef.current.time < 5000) {
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.05;
    utterance.pitch = 1;
    
    utterance.onstart = () => {
      setIsSpeaking(true);
      setCurrentSpeech(text);
    };
    
    utterance.onend = () => {
      setIsSpeaking(false);
      setCurrentSpeech(null);
    };

    window.speechSynthesis.speak(utterance);
    lastSpokenRef.current = { text, time: now };
  };

  useEffect(() => {
    let stream: MediaStream | null = null;

    const setupCameraAndModel = async () => {
      try {
        await tf.ready();
        const detectorConfig = { modelType: poseDetection.movenet.modelType.SINGLEPOSE_LIGHTNING };
        detectorRef.current = await poseDetection.createDetector(poseDetection.SupportedModels.MoveNet, detectorConfig);

        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'user', width: 640, height: 480 },
          audio: false,
        });

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.onloadedmetadata = () => {
            videoRef.current?.play();
            setIsLoaded(true);
            detectPose();
          };
        }
      } catch (error) {
        console.error("Error accessing camera or loading model:", error);
        setFeedback("Camera access required for AI verification.");
      }
    };

    setupCameraAndModel();

    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
      if (stream) stream.getTracks().forEach(track => track.stop());
    };
  }, []);

  const detectPose = async () => {
    if (!videoRef.current || !canvasRef.current || !detectorRef.current) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    if (video.readyState === 4 && ctx) {
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;

      const poses = await detectorRef.current.estimatePoses(video);

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (poses.length > 0) {
        const pose = poses[0];
        drawSkeleton(pose.keypoints, ctx);
        analyzeSquat(pose.keypoints);
      }
    }

    requestRef.current = requestAnimationFrame(detectPose);
  };

  const drawSkeleton = (keypoints: poseDetection.Keypoint[], ctx: CanvasRenderingContext2D) => {
    const adjacentKeyPoints = poseDetection.util.getAdjacentPairs(poseDetection.SupportedModels.MoveNet);
    
    ctx.fillStyle = '#34d399';
    ctx.strokeStyle = '#34d399';
    ctx.lineWidth = 4;

    keypoints.forEach(keypoint => {
      if (keypoint.score && keypoint.score > 0.3) {
        ctx.beginPath();
        ctx.arc(keypoint.x, keypoint.y, 6, 0, 2 * Math.PI);
        ctx.fill();
      }
    });

    adjacentKeyPoints.forEach(([i, j]) => {
      const kp1 = keypoints[i];
      const kp2 = keypoints[j];
      if (kp1.score && kp1.score > 0.3 && kp2.score && kp2.score > 0.3) {
        ctx.beginPath();
        ctx.moveTo(kp1.x, kp1.y);
        ctx.lineTo(kp2.x, kp2.y);
        ctx.stroke();
      }
    });
  };

  const analyzeSquat = (keypoints: poseDetection.Keypoint[]) => {
    const getKp = (name: string) => keypoints.find(kp => kp.name === name);
    
    const leftHip = getKp('left_hip');
    const rightHip = getKp('right_hip');
    const leftKnee = getKp('left_knee');
    const rightKnee = getKp('right_knee');
    const leftAnkle = getKp('left_ankle');
    const rightAnkle = getKp('right_ankle');
    const leftShoulder = getKp('left_shoulder');
    const rightShoulder = getKp('right_shoulder');

    if (!leftHip || !rightHip || !leftKnee || !rightKnee || !leftShoulder || !rightShoulder || !leftAnkle || !rightAnkle) return;
    if ((leftHip.score || 0) < 0.3 || (leftKnee.score || 0) < 0.3) return;

    const hipY = (leftHip.y + rightHip.y) / 2;
    const kneeY = (leftKnee.y + rightKnee.y) / 2;
    const shoulderY = (leftShoulder.y + rightShoulder.y) / 2;
    const ankleDistX = Math.abs(leftAnkle.x - rightAnkle.x);
    const shoulderDistX = Math.abs(leftShoulder.x - rightShoulder.x);

    const torsoLength = hipY - shoulderY;

    // Track direction
    const prevHipY = prevHipYRef.current;
    prevHipYRef.current = hipY;
    const isAscending = hipY < prevHipY - 2; // y decreases as they go up

    // Stance feedback
    if (ankleDistX < shoulderDistX * 0.8) {
      setStanceFeedback("Widen your stance");
      speak("Widen your stance for better balance.");
    } else {
      setStanceFeedback("Feet width looks good");
    }

    // Squat logic
    const isDown = hipY > kneeY - (torsoLength * 0.2);
    const isUp = hipY < kneeY - (torsoLength * 0.5);

    if (isDown && squatStateRef.current === 'up') {
      squatStateRef.current = 'down';
      setFeedback("Good depth! Now push up.");
    } else if (isUp && squatStateRef.current === 'down') {
      squatStateRef.current = 'up';
      setReps(prev => {
        const newReps = prev + 1;
        
        // Motivational phrases
        const motivations = ["Great rep!", "Keep it up!", "You're doing awesome!", "Perfect form!"];
        const motivation = motivations[Math.floor(Math.random() * motivations.length)];
        
        if (newReps === 10) speak("Halfway there! Keep going!", true);
        else if (newReps === 19) speak("One more! Make it count!", true);
        else if (newReps === 20) speak("Workout complete! Great job!", true);
        else speak(`${newReps}. ${motivation}`, true);

        if (newReps >= 20) {
          setTimeout(() => navigate('success'), 2000);
        }
        return newReps;
      });
      setFeedback("Great rep!");
    } else if (squatStateRef.current === 'up' && hipY > kneeY - (torsoLength * 0.5) && !isDown) {
      // If they are in the middle zone and start ascending without reaching the bottom
      if (isAscending) {
        setFeedback("Lower your hips more");
        speak("Lower your hips more. Go deeper.");
      }
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col h-full min-h-screen bg-[#0A1A10] relative overflow-hidden"
    >
      {/* Camera Feed & Canvas */}
      <div className="absolute inset-0 z-0 bg-black flex items-center justify-center overflow-hidden">
        {!isLoaded && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0A1A10] z-10">
            <Camera size={48} className="text-emerald-500 mb-4 animate-pulse" />
            <p className="text-emerald-400 font-medium tracking-widest uppercase text-sm">Initializing AI Camera...</p>
          </div>
        )}
        <video 
          ref={videoRef} 
          className="absolute min-w-full min-h-full object-cover opacity-60 scale-x-[-1]" 
          playsInline 
          muted 
        />
        <canvas 
          ref={canvasRef} 
          className="absolute min-w-full min-h-full object-cover scale-x-[-1]" 
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A1A10]/80 via-transparent to-[#0A1A10] pointer-events-none"></div>
      </div>

      {/* Header */}
      <header className="flex items-center justify-between p-6 relative z-20">
        <button onClick={() => navigate('dashboard')} className="p-2 -ml-2 hover:bg-white/10 rounded-full transition-colors">
          <X size={24} />
        </button>
        <h1 className="text-lg font-semibold">AI Verification</h1>
        <button onClick={() => navigate('success')} className="text-zinc-400 text-sm font-medium hover:text-white">
          Skip
        </button>
      </header>

      {/* Progress Bar */}
      <div className="px-6 relative z-20 mb-4">
        <div className="flex justify-between text-xs font-bold tracking-wider uppercase text-emerald-400 mb-2">
          <span>Session Progress</span>
          <span>{Math.round((reps / 20) * 100)}%</span>
        </div>
        <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-emerald-400"
            initial={{ width: `${((Math.max(0, reps - 1)) / 20) * 100}%` }}
            animate={{ width: `${(reps / 20) * 100}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
        <div className="flex justify-between text-sm text-zinc-400 mt-2">
          <span>Current: Squats</span>
          <span>{reps} / 20 Reps</span>
        </div>
      </div>

      {/* Main Area */}
      <div className="flex-1 relative z-20 flex flex-col items-center justify-center px-6">
        
        {/* Top Badges */}
        <div className="absolute top-4 left-6 flex gap-2">
          <div className="bg-black/60 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-full flex items-center gap-2 text-xs font-bold tracking-widest">
            <div className={`w-2 h-2 rounded-full ${isLoaded ? 'bg-red-500 animate-pulse' : 'bg-zinc-500'}`}></div>
            REC
          </div>
        </div>
        <div className="absolute top-4 right-6">
          <div className="bg-black/60 backdrop-blur-md border border-emerald-500/30 px-3 py-1.5 rounded-full flex items-center gap-2 text-xs font-bold tracking-widest text-emerald-400">
            <Lock size={12} />
            APPS LOCKED
          </div>
        </div>

        {/* Circular Rep Counter */}
        <div className="absolute top-16 flex flex-col items-center">
          <div className="relative w-32 h-32 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90 absolute inset-0">
              <circle cx="64" cy="64" r="60" stroke="rgba(255,255,255,0.1)" strokeWidth="8" fill="none" />
              <motion.circle 
                cx="64" cy="64" r="60" 
                stroke="#34d399" 
                strokeWidth="8" 
                fill="none" 
                strokeDasharray="377" 
                animate={{ strokeDashoffset: 377 - (377 * (reps / 20)) }}
                transition={{ duration: 0.5 }}
                strokeLinecap="round"
              />
            </svg>
            <div className="text-center">
              <div className="text-4xl font-bold flex items-baseline justify-center">
                {reps}<span className="text-xl text-emerald-400">/20</span>
              </div>
              <div className="text-[10px] font-bold tracking-widest uppercase text-emerald-500 mt-1">Reps</div>
            </div>
          </div>
          <div className="mt-4 bg-emerald-500/20 border border-emerald-500/50 text-emerald-400 px-4 py-1 rounded-full text-xs font-bold tracking-widest uppercase">
            Current: Squats
          </div>
        </div>

        {/* AI Coach Popups */}
        <AnimatePresence>
          {feedback && (
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="absolute right-6 top-1/3 space-y-3"
            >
              <div className="bg-black/80 backdrop-blur-md border border-emerald-500/30 rounded-2xl p-4 w-48 shadow-2xl">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-bold tracking-widest uppercase text-zinc-400">AI Coach</span>
                  <Activity size={12} className="text-emerald-400" />
                </div>
                <p className="font-semibold text-white text-sm">{feedback}</p>
              </div>

              {stanceFeedback && (
                <div className="bg-black/80 backdrop-blur-md border border-emerald-500/30 rounded-2xl p-4 w-48 shadow-2xl ml-8">
                  <div className="text-[10px] font-bold tracking-widest uppercase text-zinc-400 mb-1">Stance</div>
                  <p className="font-medium text-emerald-400 text-sm">{stanceFeedback}</p>
                </div>
              )}
            </motion.div>
          )}

          {isSpeaking && currentSpeech && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="absolute bottom-32 left-6 right-6"
            >
              <div className="bg-black/80 backdrop-blur-md border border-emerald-500/30 rounded-3xl p-6 text-center shadow-2xl shadow-emerald-500/10">
                <div className="flex items-center justify-center gap-2 text-emerald-400 text-xs font-bold tracking-widest uppercase mb-3">
                  <Volume2 size={14} /> VOICE ASSISTANT
                </div>
                <p className="text-lg font-medium">"{currentSpeech}"</p>
                
                {/* Audio Waveform */}
                <div className="flex items-center justify-center gap-1 mt-4 h-8">
                  {[1, 2, 3, 4, 5, 6, 7].map((i) => (
                    <motion.div 
                      key={i}
                      className="w-1.5 bg-emerald-400 rounded-full"
                      animate={{ height: ['20%', '100%', '40%', '80%', '20%'] }}
                      transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.1 }}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>

      {/* Footer Controls */}
      <div className="px-6 pb-8 relative z-20">
        <div className="flex justify-between items-end mb-6">
          <div>
            <p className="text-[10px] font-bold tracking-widest uppercase text-zinc-400 mb-1">UP NEXT</p>
            <div className="flex items-center gap-2">
              <UserIcon size={16} className="text-emerald-400" />
              <h3 className="text-xl font-bold">Push-ups</h3>
            </div>
          </div>
          <div className="flex items-center gap-1 text-zinc-400 text-sm font-medium">
            <Activity size={14} /> 3 Sets
          </div>
        </div>

        <div className="flex gap-4">
          <button className="flex-1 bg-white/5 border border-white/10 text-zinc-400 rounded-2xl py-4 font-semibold flex items-center justify-center gap-2 hover:bg-white/10 transition-colors">
            <Lock size={18} />
            Safe Quit
          </button>
          <button className="w-16 h-16 bg-white/5 border border-white/10 text-white rounded-2xl flex items-center justify-center hover:bg-white/10 transition-colors">
            <Pause size={24} fill="currentColor" />
          </button>
        </div>
        <p className="text-center text-xs text-zinc-500 mt-4">Finish set to unlock Safe Quit</p>
      </div>
    </motion.div>
  );
}

function UserIcon({ size, className }: { size: number, className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
      <circle cx="12" cy="7" r="4"></circle>
    </svg>
  );
}

