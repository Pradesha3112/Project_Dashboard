// PROJECTDASHBOARD\frontend\src\components\Newproject.js
import React, { useState } from 'react';

function Newproject() {
  const [projectname, setProjectname] = useState('');
  const [projectaim, setProjectaim] = useState('');
  const [projectalgorithm, setProjectalgorithm] = useState('');
  const [projectprogram, setProjectprogram] = useState('');
  const [projectoutput, setProjectoutput] = useState('');
  const [message, setMessage] = useState('');

  const handleNewproject = async () => {
    if (!projectname.trim()) {
      setMessage("Project name is required");
      return;
    }

    try {
      const response = await fetch('http://localhost:3001/newproject', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          projectname,
          projectaim,
          projectalgorithm,
          projectprogram,
          projectoutput
        }),
      });

      const data = await response.json();
      setMessage(data.message);

      if (response.status === 201) {
        setProjectname('');
        setProjectaim('');
        setProjectalgorithm('');
        setProjectprogram('');
        setProjectoutput('');
      }

    } catch (error) {
      console.error(error);
      setMessage("Server error");
    }
  };

  // Styling
  const containerStyle = {
    backgroundColor: '#f5f5f5',
    padding: '40px',
    borderRadius: '12px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
    maxWidth: '900px',
    margin: '50px auto',
    fontFamily: 'Arial, sans-serif'
  };

  const inputStyle = {
    width: '90%',
    padding: '10px',
    margin: '8px 0 20px 0',
    borderRadius: '8px',
    border: '1px solid #ccc',
    fontSize: '16px'
  };

  const textareaStyle = {
    width: '90%',
    padding: '10px',
    margin: '8px 0 20px 0',
    borderRadius: '8px',
    border: '1px solid #ccc',
    fontSize: '16px',
    resize: 'vertical'
  };

  const buttonStyle = {
    backgroundColor: '#4CAF50',
    color: 'white',
    padding: '12px 30px',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '16px',
    transition: '0.3s'
  };

  const buttonHoverStyle = {
    backgroundColor: '#45a049'
  };

  const [hover, setHover] = useState(false);

  return (
    <div style={containerStyle}>
      <h1 style={{ color: '#333', marginBottom: '30px' }}>Create New Project</h1>

      <h4>Project Name</h4>
      <input
        type="text"
        placeholder="Enter project name"
        value={projectname}
        onChange={(e) => setProjectname(e.target.value)}
        style={inputStyle}
      />

      <h4>Aim</h4>
      <textarea
        placeholder="Enter project aim"
        value={projectaim}
        onChange={(e) => setProjectaim(e.target.value)}
        rows={4}
        style={textareaStyle}
      />

      <h4>Algorithm</h4>
      <textarea
        placeholder="Enter project algorithm"
        value={projectalgorithm}
        onChange={(e) => setProjectalgorithm(e.target.value)}
        rows={6}
        style={textareaStyle}
      />

      <h4>Program</h4>
      <textarea
        placeholder="Enter project program"
        value={projectprogram}
        onChange={(e) => setProjectprogram(e.target.value)}
        rows={6}
        style={textareaStyle}
      />

      <h4>Output</h4>
      <textarea
        placeholder="Enter project output"
        value={projectoutput}
        onChange={(e) => setProjectoutput(e.target.value)}
        rows={6}
        style={textareaStyle}
      />

      <br />
      <button
        style={hover ? { ...buttonStyle, ...buttonHoverStyle } : buttonStyle}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        onClick={handleNewproject}
      >
        Submit
      </button>

      {/* Display message */}
      {message && <p style={{ color: message.includes("success") ? "green" : "red", marginTop: '20px' }}>{message}</p>}
    </div>
  );
}

export default Newproject;
