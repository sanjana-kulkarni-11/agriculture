import React, { useState } from 'react';
import './CropSelection.css';

function CropSelection() {
    const [selectedCrop, setSelectedCrop] = useState(null);
    
    // Previous hardcoded crop data
    const crops = [
        {
            name: "Rice",
            image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400",
            description: "Rice is a staple food crop that requires flooded fields and warm climate.",
            climate: "Tropical/Subtropical",
            soil: "Clay loam with good water retention",
            water: "High (flooded fields)",
            yield: "4-6 tons per hectare"
        },
        {
            name: "Wheat",
            image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400",
            description: "Wheat is a cereal grain used for making flour and bread products.",
            climate: "Temperate",
            soil: "Well-drained loamy soil",
            water: "Moderate (600-700mm annually)",
            yield: "3-4 tons per hectare"
        },
        {
            name: "Corn (Maize)",
            image: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=400",
            description: "Corn is a versatile crop used for food, feed, and industrial purposes.",
            climate: "Warm temperate to tropical",
            soil: "Deep, fertile, well-drained soil",
            water: "Moderate to high (500-800mm)",
            yield: "8-12 tons per hectare"
        },
        {
            name: "Tomato",
            image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400",
            description: "Tomatoes are nutrient-rich vegetables used in various culinary applications.",
            climate: "Warm season crop",
            soil: "Well-drained, fertile soil with pH 6.0-6.8",
            water: "Regular watering (25-30mm per week)",
            yield: "40-60 tons per hectare"
        },
        {
            name: "Potato",
            image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400",
            description: "Potatoes are tuber crops that serve as a major food source worldwide.",
            climate: "Cool season crop",
            soil: "Loose, well-drained soil",
            water: "Moderate (400-600mm)",
            yield: "25-40 tons per hectare"
        },
        {
            name: "Cotton",
            image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400",
            description: "Cotton is a fiber crop used in textile manufacturing.",
            climate: "Warm, sunny climate",
            soil: "Deep, well-drained fertile soil",
            water: "Moderate (500-700mm)",
            yield: "1-2 tons per hectare"
        }
    ];

    const handleCropSelect = (crop) => {
        setSelectedCrop(crop);
    };

    return (
        <div className="crop-selection-container">
            <h2 className="crop-selection-title">Crop Selection</h2>
            <div className="crop-grid">
                {crops.map((crop, index) => (
                    <div
                        key={index}
                        className="crop-card"
                        onClick={() => handleCropSelect(crop)}
                    >
                        <img src={crop.image} alt={crop.name} className="crop-image" />
                        <h3 className="crop-name">{crop.name}</h3>
                        <p className="crop-description">{crop.description}</p>
                        <div className="crop-info">
                            <p><strong>Climate:</strong> {crop.climate}</p>
                            <p><strong>Soil:</strong> {crop.soil}</p>
                            <p><strong>Water:</strong> {crop.water}</p>
                            <p><strong>Yield:</strong> {crop.yield}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Display selected crop details in a modal */}
            {selectedCrop && (
                <div className="crop-modal">
                    <div className="crop-modal-content">
                        <span className="close-modal" onClick={() => setSelectedCrop(null)}>
                            &times;
                        </span>
                        <h2>{selectedCrop.name}</h2>
                        <img src={selectedCrop.image} alt={selectedCrop.name} className="modal-crop-image" />
                        <p>{selectedCrop.description}</p>
                        <div className="modal-crop-info">
                            <p><strong>Climate:</strong> {selectedCrop.climate}</p>
                            <p><strong>Soil:</strong> {selectedCrop.soil}</p>
                            <p><strong>Water:</strong> {selectedCrop.water}</p>
                            <p><strong>Yield:</strong> {selectedCrop.yield}</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default CropSelection;