import React, { useState } from 'react';
import './Password.css'; // Create this CSS file

function PasswordStrength() {
  const [password, setPassword] = useState('');
  const [strength, setStrength] = useState('');
  const [hidePassword, setHidePassword] = useState(true);

  const evaluatePassword = (pwd) => {
    setPassword(pwd);

    // Strength checks
    const strongRegex = new RegExp("^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&#^])[A-Za-z\\d@$!%*?&#^]{8,}$");
    const mediumRegex = new RegExp("^(((?=.*[a-z])(?=.*[A-Z]))|((?=.*[a-z])(?=.*\\d))|((?=.*[A-Z])(?=.*\\d)))(?=.{6,})");

    if (strongRegex.test(pwd)) {
      setStrength('strong');
    } else if (mediumRegex.test(pwd)) {
      setStrength('medium');
    } else {
      setStrength('weak');
    }
  };

  const getStrengthColor = () => {
    switch (strength) {
      case 'strong':
        return '#3FBB60'; // Green
      case 'medium':
        return '#FE804D'; // Orange
      case 'weak':
        return '#FF0054'; // Red
      default:
        return '#ccc';
    }
  };

  return (
    <div className="container">
      <h2>Password Strength Checker</h2>
      <div className="input-group">
        <input  
          type={hidePassword ? 'password' : 'text'}
          placeholder="Enter password"
          value={password}
          onChange={(e) => evaluatePassword(e.target.value)}
        />
        <button
          className="toggle-btn"
          onClick={(e) => {
            e.preventDefault();
            setHidePassword(!hidePassword);
          }}
        >
          {hidePassword ? 'Show' : 'Hide'}
        </button>
      </div>

      {password && (
        <div className="strength-meter">
          <div
            className="strength-bar"
            style={{
              width:
                strength === 'strong'
                  ? '100%'
                  : strength === 'medium'
                  ? '66%'
                  : '33%',
              backgroundColor: getStrengthColor(),
            }}
          ></div>
        </div>
      )}

      {password && (
        <p className="strength-text" style={{ color: getStrengthColor() }}>
          {strength === 'strong'
            ? 'Strong password 💪'
            : strength === 'medium'
            ? 'Medium strength 😐'
            : 'Weak password 😓'}
        </p>
      )}
    </div>
  );
}

export default PasswordStrength;



    
                    