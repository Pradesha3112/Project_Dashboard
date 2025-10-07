import React, { useState } from 'react';
import CanvasJSReact from '@canvasjs/react-charts';
import { useLocation, useNavigate } from 'react-router-dom';

var CanvasJSChart = CanvasJSReact.CanvasJSChart;

function countWordsInParagraph(paragraph) {
  const words = paragraph.trim().split(/\s+/);
  return paragraph === "" ? 0 : words.length;
}

function percentage(a, b) {
  return (a / b) * 100;
}

const Project = () => {
  const [message, setMessage] = useState('');
  const [projectDetails, setProjectDetails] = useState({});
  const [chartVisible, setChartVisible] = useState(false);
  const [buttonVisible, setButtonVisible] = useState(true);
  const [hoverUpdate, setHoverUpdate] = useState(false);
  const [hoverChart, setHoverChart] = useState(false);
  const [hoverHide, setHoverHide] = useState(false);
  const [hoverDelete, setHoverDelete] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state;

  const { projectname, projectaim, projectalgorithm, projectprogram, projectoutput } = state;

  const totalWords = countWordsInParagraph(projectaim) +
    countWordsInParagraph(projectalgorithm) +
    countWordsInParagraph(projectprogram) +
    countWordsInParagraph(projectoutput);

  const options = {
    exportEnabled: true,
    animationEnabled: true,
    title: { text: projectname.toUpperCase(), fontSize: 24 },
    data: [{
      type: "pie",
      startAngle: 75,
      toolTipContent: "<b>{label}</b>: {y}%",
      showInLegend: "true",
      legendText: "{label}",
      indexLabelFontSize: 16,
      indexLabel: "{label} - {y}%",
      dataPoints: [
        { y: percentage(countWordsInParagraph(projectaim), totalWords), label: "Aim" },
        { y: percentage(countWordsInParagraph(projectalgorithm), totalWords), label: "Algorithm" },
        { y: percentage(countWordsInParagraph(projectprogram), totalWords), label: "Program" },
        { y: percentage(countWordsInParagraph(projectoutput), totalWords), label: "Output" },
      ]
    }]
  };

  const handleInputChange = (fieldName, value) => {
    setProjectDetails({ ...projectDetails, [fieldName]: value });
  };

  const handleChart = () => { setChartVisible(true); setButtonVisible(false); };
  const handleHide = () => { setChartVisible(false); setButtonVisible(true); };

  // 🟩 UPDATE PROJECT
  const handleUpdate = async () => {
    try {
      const updatedProjectDetails = {
        projectname,
        projectaim: projectDetails.projectAim || projectaim,
        projectalgorithm: projectDetails.projectAlgorithm || projectalgorithm,
        projectprogram: projectDetails.projectProgram || projectprogram,
        projectoutput: projectDetails.projectOutput || projectoutput
      };

      const response = await fetch('http://localhost:3001/project', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedProjectDetails),
      });

      const data = await response.json();
      setMessage(data.message);
    } catch (error) {
      console.error(error);
      setMessage("Server error");
    }
  };

  // 🟥 DELETE PROJECT
  const handleDelete = async () => {
    if (!window.confirm(`Are you sure you want to delete "${projectname}"?`)) return;

    try {
      const response = await fetch(`http://localhost:3001/project/${projectname}`, {
        method: 'DELETE',
      });

      const data = await response.json();
      setMessage(data.message);

      if (response.status === 200) {
        setTimeout(() => navigate('/'), 1500);
      }
    } catch (error) {
      console.error(error);
      setMessage("Server error while deleting project");
    }
  };

  // 💅 Styles
  const containerStyle = {
    maxWidth: '900px',
    margin: '50px auto',
    backgroundColor: '#f5f7fa',
    padding: '40px',
    borderRadius: '15px',
    boxShadow: '0 8px 20px rgba(0,0,0,0.2)',
    fontFamily: 'Poppins, sans-serif'
  };

  const inputStyle = {
    width: '95%',
    padding: '10px',
    margin: '10px 0 20px 0',
    borderRadius: '8px',
    border: '1px solid #ccc',
    fontSize: '16px'
  };

  const textareaStyle = {
    ...inputStyle,
    resize: 'vertical'
  };

  const buttonStyle = {
    backgroundColor: '#007BFF',
    color: 'white',
    padding: '12px 25px',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '16px',
    margin: '10px',
    transition: '0.3s'
  };

  const deleteButtonStyle = {
    ...buttonStyle,
    backgroundColor: '#DC3545'
  };

  const buttonHoverStyle = {
    backgroundColor: '#0056b3'
  };

  return (
    <div style={containerStyle}>
      <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>📘 Project Details</h2>

      <h4>Project Name</h4>
      <input type="text" value={projectname} disabled style={inputStyle} />

      <h4>Aim</h4>
      <textarea
        placeholder="Aim"
        value={projectDetails.projectAim || projectaim}
        onChange={(e) => handleInputChange('projectAim', e.target.value)}
        rows={4}
        style={textareaStyle}
      />

      <h4>Algorithm</h4>
      <textarea
        placeholder="Algorithm"
        value={projectDetails.projectAlgorithm || projectalgorithm}
        onChange={(e) => handleInputChange('projectAlgorithm', e.target.value)}
        rows={6}
        style={textareaStyle}
      />

      <h4>Program</h4>
      <textarea
        placeholder="Program"
        value={projectDetails.projectProgram || projectprogram}
        onChange={(e) => handleInputChange('projectProgram', e.target.value)}
        rows={6}
        style={textareaStyle}
      />

      <h4>Output</h4>
      <textarea
        placeholder="Output"
        value={projectDetails.projectOutput || projectoutput}
        onChange={(e) => handleInputChange('projectOutput', e.target.value)}
        rows={6}
        style={textareaStyle}
      />

      <div style={{ textAlign: 'center' }}>
        <button
          style={hoverUpdate ? { ...buttonStyle, ...buttonHoverStyle } : buttonStyle}
          onMouseEnter={() => setHoverUpdate(true)}
          onMouseLeave={() => setHoverUpdate(false)}
          onClick={handleUpdate}
        >
          💾 Update
        </button>

        {buttonVisible && (
          <button
            style={hoverChart ? { ...buttonStyle, ...buttonHoverStyle } : buttonStyle}
            onMouseEnter={() => setHoverChart(true)}
            onMouseLeave={() => setHoverChart(false)}
            onClick={handleChart}
          >
            📊 View Report
          </button>
        )}

        {chartVisible && (
          <>
            <div style={{ marginTop: '30px' }}>
              <CanvasJSChart options={options} />
            </div>
            <button
              style={hoverHide ? { ...buttonStyle, ...buttonHoverStyle } : buttonStyle}
              onMouseEnter={() => setHoverHide(true)}
              onMouseLeave={() => setHoverHide(false)}
              onClick={handleHide}
            >
              ❌ Hide Report
            </button>
          </>
        )}

        <button
          style={hoverDelete ? { ...deleteButtonStyle, backgroundColor: '#a71d2a' } : deleteButtonStyle}
          onMouseEnter={() => setHoverDelete(true)}
          onMouseLeave={() => setHoverDelete(false)}
          onClick={handleDelete}
        >
          🗑️ Delete Project
        </button>

        {message && (
          <p style={{ color: message.includes("success") ? "green" : "red", marginTop: '20px', fontWeight: '500' }}>
            {message}
          </p>
        )}
      </div>
    </div>
  );
};

export default Project;
