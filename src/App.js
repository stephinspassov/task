import React, { useState } from 'react';
import "./assets/style.css"

const App = () => {
  const mydata = {
    "rows": [
      {
        "id": "electronics",
        "label": "Electronics",
        "value": 1400,
        "original": 1400,
        "children": [
          {
            "id": "phones",
            "label": "Phones",
            "value": 800,
            "original": 800
          },
          {
            "id": "laptops",
            "label": "Laptops",
            "value": 700,
            "original": 700
          }
        ]
      },
      {
        "id": "furniture",
        "label": "Furniture",
        "value": 1000,
        "original": 1000,
        "children": [
          {
            "id": "tables",
            "label": "Tables",
            "value": 300,
            "original": 300
          },
          {
            "id": "chairs",
            "label": "Chairs",
            "value": 700,
            "original": 700
          }
        ]
      }
    ]
  };

  const [data, setData] = useState(mydata);
  const [inputs, setInputs] = useState({});


  const updateValue = (id, newValue) => {
    setData(prev => ({
      ...prev,
      rows: prev.rows.map(row => {
        if (row.id === id) {
          return { ...row, value: newValue };
        }
        
        if (row.children) {
          const updatedChildren = row.children.map(child => 
            child.id === id ? { ...child, value: newValue } : child
          );
          const parentValue = updatedChildren.reduce((sum, child) => sum + child.value, 0);
          return { ...row, children: updatedChildren, value: parentValue };
        }
        
        return row;
      })
    }));
  };

  // Get current value by ID
  const getValue = (id) => {
    for (let row of data.rows) {
      if (row.id === id) return row.value;
      if (row.children) {
        const child = row.children.find(c => c.id === id);
        if (child) return child.value;
      }
    }
    return 0;
  };

  // Get original value by ID
  const getOriginal = (id) => {
    for (let row of data.rows) {
      if (row.id === id) return row.original;
      if (row.children) {
        const child = row.children.find(c => c.id === id);
        if (child) return child.original;
      }
    }
    return 0;
  };

  // Calculate  percentage
  const getVariance = (id) => {
    const current = getValue(id);
    const original = getOriginal(id);
    return original ? ((current - original) / original * 100).toFixed(1) : '0.0';
  };

  // percentage increase
  const handlePercent = (id) => {
    const percent = parseFloat(inputs[id]) || 0;
    const current = getValue(id);
    const newValue = Math.round(current * (1 + percent / 100));
    updateValue(id, newValue);
    setInputs(prev => ({ ...prev, [id]: '' }));
  };

  // direct value setting
  const handleDirect = (id) => {
    const newValue = parseInt(inputs[id]) || 0;
    updateValue(id, newValue);
    setInputs(prev => ({ ...prev, [id]: '' }));
  };

  const grandTotal = data.rows.reduce((sum, row) => sum + row.value, 0);

  return (
    <div className="container">
      <h1 className="title">Hierarchical Table Website</h1>
      
      <table className="data-table">
        <thead>
          <tr>
            <th>Label</th>
            <th>Value</th>
            <th>Input</th>
            <th>Allocation %</th>
            <th>Allocation Val</th>
            <th>Variance %</th>
          </tr>
        </thead>
        <tbody>
          {data.rows.map(row => (
            <React.Fragment key={row.id}>
              {/* Parent Row */}
              <tr className="parent-row">
                <td className="label-cell font-bold">{row.label}</td>
                <td className="value-cell">{row.value}</td>
                <td className="input-cell">
                  <input
                    type="text"
                    value={inputs[row.id] || ''}
                    onChange={(e) => setInputs(prev => ({ ...prev, [row.id]: e.target.value }))}
                    className="input-field"
                  />
                </td>
                <td className="button-cell">
                  <button
                    onClick={() => handlePercent(row.id)}
                    className="btn btn-percent"
                  >
                    Allocation %
                  </button>
                </td>
                <td className="button-cell">
                  <button
                    onClick={() => handleDirect(row.id)}
                    className="btn btn-direct"
                  >
                    Allocation Val
                  </button>
                </td>
                <td className="variance-cell">{getVariance(row.id)}%</td>
              </tr>
              
              {/* Child Rows */}
              {row.children?.map(child => (
                <tr key={child.id} className="child-row">
                  <td className="label-cell">— {child.label}</td>
                  <td className="value-cell">{child.value}</td>
                  <td className="input-cell">
                    <input
                      type="text"
                      value={inputs[child.id] || ''}
                      onChange={(e) => setInputs(prev => ({ ...prev, [child.id]: e.target.value }))}
                      className="input-field"
                    />
                  </td>
                  <td className="button-cell">
                    <button
                      onClick={() => handlePercent(child.id)}
                      className="btn btn-percent"
                    >
                      Allocation %
                    </button>
                  </td>
                  <td className="button-cell">
                    <button
                      onClick={() => handleDirect(child.id)}
                      className="btn btn-direct"
                    >
                      Allocation Val
                    </button>
                  </td>
                  <td className="variance-cell">{getVariance(child.id)}%</td>
                </tr>
              ))}
            </React.Fragment>
          ))}
          
          {/* Grand Total Row */}
          <tr className="total-row">
            <td className="label-cell font-bold">Grand Total</td>
            <td className="value-cell font-bold">{grandTotal}</td>
            <td className="input-cell"></td>
            <td className="button-cell"></td>
            <td className="button-cell"></td>
            <td className="variance-cell font-bold">0%</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default App;