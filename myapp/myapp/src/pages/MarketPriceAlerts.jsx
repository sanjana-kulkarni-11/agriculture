import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './MarketPriceAlerts.css'; // Add CSS for better UI

function MarketPriceAlerts() {
  const [crops, setCrops] = useState([]); // Initialize as an empty array
  const [selectedCrop, setSelectedCrop] = useState('');
  const [priceThreshold, setPriceThreshold] = useState('');
  const [currentPrice, setCurrentPrice] = useState(null);
  const [alertMessage, setAlertMessage] = useState('');
  const [marketData, setMarketData] = useState(null);
  const [loading, setLoading] = useState(false);

  // Fetch available crops from the backend
  useEffect(() => {
    setLoading(true);
    axios.get('http://localhost:9000/api/crops')
      .then((response) => {
                console.log('Crops response:', response.data); // Log the response
        // Handle both array and object responses
        if (Array.isArray(response.data)) {
          setCrops(response.data);
        } else if (response.data && Array.isArray(response.data.crops)) {
          setCrops(response.data.crops);
        } else {
          console.error('Invalid crops data format:', response.data);
          setAlertMessage('Invalid data format received from the server.');
        }
      })
      .catch((error) => {
        console.error('Error fetching crops:', error);
        setAlertMessage('Error fetching crops. Please try again.');
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const handleCropChange = (event) => {
    setSelectedCrop(event.target.value);
    setMarketData(null); // Clear market data when crop changes
  };

  const handleThresholdChange = (event) => {
    const value = parseFloat(event.target.value);
    if (value >= 0) {
      setPriceThreshold(value);
    } else {
      setAlertMessage('Price threshold must be a positive number.');
    }
  };

  const handleSetAlert = () => {
    if (!selectedCrop || !priceThreshold) {
      setAlertMessage('Please select a crop and set a price threshold.');
      return;
    }

    setLoading(true);
    axios.post('http://localhost:9000/api/set-alert', {
      crop: selectedCrop,
      threshold: priceThreshold,
    })
      .then(() => {
        setAlertMessage('Alert set successfully.');
      })
      .catch((error) => {
        console.error('Error setting alert:', error);
        setAlertMessage('Error setting alert. Please try again.');
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const handleGetMarketData = async () => {
    if (!selectedCrop) {
      setAlertMessage('Please select a crop.');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.get(`http://localhost:9000/api/market-data?crop=${selectedCrop}`);
      setMarketData(response.data);
      setCurrentPrice(response.data.currentPrice);
    } catch (error) {
      console.error('Error fetching market data:', error);
      setAlertMessage('Error fetching market data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="market-price-alerts">
      <h2>Crop Price Alert</h2>
      <div className="form-group">
        <label>Select Crop:</label>
        <select value={selectedCrop} onChange={handleCropChange} disabled={loading}>
          <option value="">Select Crop</option>
          {Array.isArray(crops) && crops.map((crop) => (
            <option key={crop.id} value={crop.name}>
              {crop.name}
            </option>
          ))}
        </select>
      </div>
      <div className="form-group">
        <label>Price Threshold:</label>
        <input
          type="number"
          value={priceThreshold}
          onChange={handleThresholdChange}
          disabled={loading}
        />
      </div>
      <button onClick={handleSetAlert} disabled={loading}>
        {loading ? 'Setting Alert...' : 'Set Alert'}
      </button>
      <button onClick={handleGetMarketData} disabled={loading || !selectedCrop}>
        {loading ? 'Fetching Market Data...' : 'Get Market Data'}
      </button>
      {alertMessage && <p className="alert-message">{alertMessage}</p>}
      {marketData && (
        <div className="market-data">
          <h3>Market Data for {selectedCrop}</h3>
          <p>Current Price: {marketData.currentPrice}</p>
          <p>Historical Data: {marketData.historicalData.join(', ')}</p>
        </div>
      )}
    </div>
  );
}

export default MarketPriceAlerts;