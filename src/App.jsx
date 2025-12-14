import { useState, useEffect } from 'react';
import zoomSdk from '@zoom/appssdk';
import './App.css';

function App() {
  const [status, setStatus] = useState('Initializing SDK...');
  const [userName, setUserName] = useState('—');
  const [meetingId, setMeetingId] = useState('—');
  const [output, setOutput] = useState('');
  const [sdkReady, setSdkReady] = useState(false);

  useEffect(() => {
    async function initZoomSDK() {
      try {
        // Configure and initialize the Zoom Apps SDK
        const configResponse = await zoomSdk.config({
          capabilities: [
            'getUserContext',
            'getMeetingContext',
            'openUrl',
            'showNotification',
            'authorize'
          ]
        });
        
        console.log('SDK configured:', configResponse);
        setStatus('SDK initialized successfully!');
        setSdkReady(true);

        // Fetch user context (name)
        const userContext = await zoomSdk.getUserContext();
        setUserName(userContext.screenName || 'Unknown');

        // Fetch meeting context (meeting ID)
        const meetingContext = await zoomSdk.getMeetingContext();
        setMeetingId(meetingContext.meetingID || 'N/A');
        
      } catch (error) {
        console.error('SDK initialization error:', error);
        setStatus(`Error: ${error.message}`);
      }
    }

    initZoomSDK();
  }, []);

  const handleFetchContext = async () => {
    try {
      const meetingContext = await zoomSdk.getMeetingContext();
      setOutput(JSON.stringify(meetingContext, null, 2));
    } catch (error) {
      setOutput(`Error: ${error.message}`);
    }
  };

  const handleShowDialog = async () => {
    try {
      const result = await zoomSdk.openUrl({
        url: 'https://zoom.us'
      });
      setOutput(`Dialog opened: ${JSON.stringify(result, null, 2)}`);
    } catch (error) {
      setOutput(`Error: ${error.message}`);
    }
  };

  const handleShowNotification = async () => {
    try {
      await zoomSdk.showNotification({
        type: 'info',
        title: 'Hello from Zoom App!',
        message: 'This is a notification from your Zoom App.'
      });
      setOutput('Notification shown successfully!');
    } catch (error) {
      setOutput(`Error: ${error.message}`);
    }
  };

  const handleOpenPopout = async () => {
    try {
      const result = await zoomSdk.openUrl({
        url: window.location.href,
        target: '_blank'
      });
      setOutput(`Popout opened: ${JSON.stringify(result, null, 2)}`);
    } catch (error) {
      setOutput(`Error: ${error.message}`);
    }
  };

  return (
    <div className="container">
      <h1>Minimal Zoom App</h1>
      <p className={sdkReady ? 'status-success' : 'status-loading'}>{status}</p>

      <div className="info">
        <div><strong>Your name:</strong> <span>{userName}</span></div>
        <div><strong>Meeting ID:</strong> <span>{meetingId}</span></div>
      </div>

      <div className="buttons">
        <button onClick={handleFetchContext} disabled={!sdkReady}>
          Fetch Meeting Context
        </button>
        <button onClick={handleShowDialog} disabled={!sdkReady}>
          Show Dialog
        </button>
        <button onClick={handleOpenPopout} disabled={!sdkReady}>
          Open Popout
        </button>
        <button onClick={handleShowNotification} disabled={!sdkReady}>
          Show Notification
        </button>
      </div>

      {output && (
        <pre className="output">{output}</pre>
      )}
    </div>
  );
}

export default App;
