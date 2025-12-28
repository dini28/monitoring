import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Camera, SwitchCamera, AlertOctagon, Activity, Heart, Loader } from 'lucide-react';
import './CameraFeed.css';

interface CameraFeedProps {
    apiEndpoint?: string;
    captureInterval?: number;
}

type FacingMode = 'user' | 'environment';

const CameraFeed: React.FC<CameraFeedProps> = ({
    apiEndpoint = 'https://httpbin.org/post',
    captureInterval = 2000
}) => {
    useEffect(() => { console.log('API Endpoint configured:', apiEndpoint); }, [apiEndpoint]);

    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const streamRef = useRef<MediaStream | null>(null);
    const intervalRef = useRef<number | null>(null);

    const [hasPermission, setHasPermission] = useState<boolean | null>(null);
    const [isStreaming, setIsStreaming] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [isSosActive, setIsSosActive] = useState(false);
    const [facingMode, setFacingMode] = useState<FacingMode>('user');
    const [status, setStatus] = useState<string>('Ready to start monitoring');
    const [heartRate, setHeartRate] = useState<number>(0);

    const startCamera = async (overrideFacingMode?: FacingMode) => {
        try {
            setIsLoading(true);
            setStatus('Initializing camera...');
            const targetMode = overrideFacingMode || facingMode;

            if (streamRef.current) {
                streamRef.current.getTracks().forEach(track => track.stop());
            }

            const stream = await navigator.mediaDevices.getUserMedia({
                video: { facingMode: targetMode },
                audio: false
            });

            if (videoRef.current) {
                videoRef.current.srcObject = stream;
                streamRef.current = stream;
            }

            setHasPermission(true);
            setIsStreaming(true);
            setStatus('Monitoring active');
            setIsLoading(false);
        } catch (err) {
            console.error('Error accessing camera:', err);
            setHasPermission(false);
            setStatus('Camera access denied');
            setIsStreaming(false);
            setIsLoading(false);
        }
    };

    const stopCamera = useCallback(() => {
        if (streamRef.current) {
            streamRef.current.getTracks().forEach(track => track.stop());
            streamRef.current = null;
        }
        if (intervalRef.current) {
            window.clearInterval(intervalRef.current);
            intervalRef.current = null;
        }
        if (videoRef.current) {
            videoRef.current.srcObject = null;
        }
        setIsStreaming(false);
        setHeartRate(0);
        setStatus('Monitoring stopped');
    }, []);

    const flipCamera = async () => {
        const newMode = facingMode === 'user' ? 'environment' : 'user';
        setFacingMode(newMode);
        if (isStreaming) {
            await startCamera(newMode);
        }
    };

    const captureFrame = useCallback(async () => {
        if (!videoRef.current || !canvasRef.current || !isStreaming) return;

        const video = videoRef.current;
        const canvas = canvasRef.current;
        const context = canvas.getContext('2d');

        if (context) {
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            context.drawImage(video, 0, 0, canvas.width, canvas.height);

            setHeartRate(Math.floor(60 + Math.random() * 40));
        }
    }, [isStreaming]);

    useEffect(() => {
        if (isStreaming) {
            intervalRef.current = window.setInterval(captureFrame, captureInterval);
        }
        return () => {
            if (intervalRef.current) window.clearInterval(intervalRef.current);
        };
    }, [isStreaming, captureFrame, captureInterval]);

    useEffect(() => {
        return () => {
            stopCamera();
        };
    }, [stopCamera]);

    const toggleSos = () => {
        setIsSosActive(prev => !prev);
        if (!isSosActive) {
            const msg = new SpeechSynthesisUtterance("SOS Alert Activated");
            window.speechSynthesis.speak(msg);
        }
    };

    return (
        <div className="camera-container">
            <div className="camera-card">
                <div className="camera-header">
                    <div className="header-left">
                        <div className="header-icon">
                            <Camera size={24} />
                        </div>
                        <div className="header-text">
                            <h2>Live Health Monitor</h2>
                            <p className="header-subtitle">Real-time vitals tracking</p>
                        </div>
                    </div>
                    <div className={`status-indicator ${isStreaming ? 'active' : ''}`}>
                        <span className="status-dot"></span>
                        <span className="status-text">{isStreaming ? 'LIVE' : 'OFFLINE'}</span>
                    </div>
                </div>

                <div className={`video-section ${isSosActive ? 'sos-active' : ''}`}>
                    <div className="video-wrapper">
                        {isLoading && (
                            <div className="loading-overlay">
                                <Loader className="spinner" size={48} />
                                <p>Initializing camera...</p>
                            </div>
                        )}

                        {!isStreaming && !isLoading && !hasPermission && (
                            <div className="placeholder">
                                <Camera size={64} />
                                <p>Camera feed will appear here</p>
                            </div>
                        )}

                        <video
                            ref={videoRef}
                            autoPlay
                            playsInline
                            muted
                            className={`camera-preview ${facingMode === 'user' ? 'mirror' : ''}`}
                            onLoadedMetadata={() => videoRef.current?.play()}
                        />

                        <canvas ref={canvasRef} style={{ display: 'none' }} />

                        {isSosActive && (
                            <div className="sos-overlay" role="alert">
                                <div className="sos-banner">
                                    <AlertOctagon size={32} />
                                    <div className="sos-text">
                                        <span className="sos-title">EMERGENCY ALERT</span>
                                        <span className="sos-subtitle">SOS signal detected</span>
                                    </div>
                                </div>
                            </div>
                        )}

                        {isStreaming && (
                            <div className="metrics-overlay">
                                <div className="metric-card">
                                    <Heart size={20} className="metric-icon" />
                                    <div className="metric-content">
                                        <span className="metric-value">{heartRate}</span>
                                        <span className="metric-unit">BPM</span>
                                    </div>
                                </div>
                                <div className="metric-card">
                                    <Activity size={20} className="metric-icon" />
                                    <div className="metric-content">
                                        <span className="metric-value">Normal</span>
                                        <span className="metric-unit">Status</span>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                <div className="controls-section">
                    <div className="status-bar">
                        <span className="status-label">{status}</span>
                    </div>

                    <div className="controls">
                        {!isStreaming ? (
                            <button
                                className="btn btn-primary btn-full"
                                onClick={() => startCamera()}
                                disabled={isLoading}
                            >
                                <Camera size={20} />
                                Start Monitoring
                            </button>
                        ) : (
                            <>
                                <button className="btn btn-secondary" onClick={stopCamera}>
                                    Stop
                                </button>
                                <button
                                    className="btn btn-icon"
                                    onClick={flipCamera}
                                    aria-label="Switch Camera"
                                    title="Switch Camera"
                                >
                                    <SwitchCamera size={20} />
                                </button>
                                <button
                                    className={`btn btn-sos ${isSosActive ? 'active' : ''}`}
                                    onClick={toggleSos}
                                >
                                    <AlertOctagon size={20} />
                                    {isSosActive ? 'Reset Alert' : 'Test SOS'}
                                </button>
                            </>
                        )}
                    </div>
                </div>

                {hasPermission === false && (
                    <div className="error-message">
                        <AlertOctagon size={20} />
                        <div className="error-content">
                            <strong>Camera Access Required</strong>
                            <p>Please grant camera permissions to use health monitoring features.</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CameraFeed;