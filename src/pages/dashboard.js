import React, { useState } from 'react';

export default function Dashboard() {
  const [videoUrl, setVideoUrl] = useState('');
  const [status, setStatus] = useState('idle');

  const handleProcess = async () => {
    setStatus('processing');
    try {
      const res = await fetch('/api/process', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ inputUrl: videoUrl })
      });
      if (res.ok) {
        setStatus('complete');
      } else {
        setStatus('idle');
        alert('Processing failed. Ensure the URL is valid.');
      }
    } catch (err) {
      setStatus('idle');
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 p-8 font-sans">
      <header className="mb-10 border-b border-slate-800 pb-4">
        <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-500">
          Creator Studio Pro
        </h1>
        <p className="text-slate-400 mt-2">Transform long-form content into vertical shorts.</p>
      </header>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-xl">
          <h2 className="text-xl font-semibold mb-4 text-white">Project Settings</h2>
          <div className="mb-6">
            <label className="block text-sm font-medium text-slate-400 mb-2">Video URL (or S3 URI)</label>
            <input 
              type="text" 
              value={videoUrl}
              onChange={(e) => setVideoUrl(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:outline-none focus:border-teal-400"
              placeholder="https://example.com/video.mp4"
            />
          </div>
          <button 
            onClick={handleProcess}
            disabled={status === 'processing' || !videoUrl}
            className="w-full mt-8 bg-teal-500 hover:bg-teal-400 text-slate-900 font-bold py-3 px-4 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {status === 'processing' ? 'Processing...' : 'Generate Shorts'}
          </button>
        </div>
        <div className="lg:col-span-2 bg-slate-800 p-6 rounded-xl border border-slate-700 flex flex-col items-center justify-center min-h-[500px]">
          {status === 'idle' && <p className="text-slate-500">Enter a video URL to start processing.</p>}
          {status === 'processing' && (
            <div className="text-center">
              <p className="text-teal-400 animate-pulse mb-4">Transcoding in progress...</p>
              <div className="w-64 bg-slate-900 rounded-full h-2.5">
                <div className="bg-teal-500 h-2.5 rounded-full w-1/3 animate-[pulse_2s_ease-in-out_infinite]"></div>
              </div>
            </div>
          )}
          {status === 'complete' && <p className="text-green-400 font-bold text-xl">Processing Complete!</p>}
        </div>
      </div>
    </div>
  );
}