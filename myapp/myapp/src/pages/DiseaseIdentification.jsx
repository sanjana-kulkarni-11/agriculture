import React, { useState } from 'react';
import './DiseaseIdentification.css';

function DiseaseIdentification() {
    const [selectedDisease, setSelectedDisease] = useState(null);

    const diseaseImages = [
        '/images/disease1.jpg',
        '/images/disease2.jpg',
        '/images/disease3.jpg',
        '/images/disease4.jpg',
        '/images/disease5.jpg',
        '/images/disease6.jpg',
        '/images/disease7.jpg',
    ];

    const diseases = [
        {
            name: "Late Blight (Phytophthora infestans)",
            image: diseaseImages[0],
            symptoms: "Water-soaked lesions on leaves that rapidly expand into dark brown/black necrotic areas. White sporangial growth on leaf undersides during humid conditions. Stem cankers and fruit rot with characteristic odor.",
            causes: "Oomycete pathogen Phytophthora infestans. Optimal conditions: 15-20°C, >90% humidity, leaf wetness >10 hours. Wind-dispersed sporangia can travel long distances.",
            treatment: "Systemic fungicides (metalaxyl, dimethomorph), copper compounds for organic systems. Remove infected tissue immediately. Improve drainage and air circulation.",
            prevention: "Resistant cultivars (R-genes), certified disease-free seed, crop rotation (3+ years), avoid overhead irrigation, weather-based spray programs.",
            severity: "Very High",
            crops: ["Tomato", "Potato", "Eggplant"],
            scientificName: "Phytophthora infestans",
            detectionMethod: "Visual inspection, molecular diagnostics (PCR), remote sensing, AI-based image analysis"
        },
        {
            name: "Powdery Mildew Complex",
            image: diseaseImages[1],
            symptoms: "Characteristic white to grayish powdery fungal growth on leaf surfaces, stems, and fruits. Chlorotic patches, leaf curling, premature senescence, and reduced photosynthetic capacity.",
            causes: "Multiple fungal species (Erysiphe, Podosphaera, Blumeria). Optimal conditions: 20-25°C, moderate humidity (40-70%), low light intensity. Obligate biotrophic pathogens.",
            treatment: "Triazole fungicides (tebuconazole, propiconazole), strobilurin compounds, sulfur-based treatments, biocontrol agents (Bacillus subtilis).",
            prevention: "Resistant varieties with Pm genes, proper plant spacing, pruning for air circulation, avoid nitrogen over-fertilization, integrated pest management.",
            severity: "Medium to High",
            crops: ["Wheat", "Barley", "Cucumber", "Grapes", "Roses", "Tomato"],
            scientificName: "Erysiphe graminis, Podosphaera xanthii",
            detectionMethod: "Microscopic examination, qPCR assays, hyperspectral imaging, machine learning classification"
        },
        {
            name: "Bacterial Leaf Spot (Xanthomonas)",
            image: diseaseImages[2],
            symptoms: "Small, water-soaked spots that enlarge into brown lesions with yellow halos. Leaf yellowing, defoliation, and fruit spotting. Systemic infection causes wilting.",
            causes: "Xanthomonas campestris and related species. Spread through water splash, contaminated tools, insects. Favored by warm, humid conditions (25-30°C, >85% humidity).",
            treatment: "Copper-based bactericides, streptomycin (where permitted), biocontrol agents, sanitation practices, resistant varieties.",
            prevention: "Pathogen-free seeds, crop rotation, drip irrigation, copper sprays, quarantine measures, field hygiene protocols.",
            severity: "High",
            crops: ["Tomato", "Pepper", "Cabbage", "Citrus", "Rice"],
            scientificName: "Xanthomonas campestris pv. vesicatoria",
            detectionMethod: "Bacterial isolation, ELISA, PCR-based diagnostics, loop-mediated isothermal amplification (LAMP)"
        },
        {
            name: "Bacterial Wilt",
            image: diseaseImages[3],
            symptoms: "Sudden wilting of plants despite adequate soil moisture. Yellowing and browning of leaves.",
            causes: "Ralstonia solanacearum bacteria enters through root wounds. Spreads through contaminated water and soil.",
            treatment: "No cure once infected. Remove and destroy infected plants immediately. Soil solarization.",
            prevention: "Use certified disease-free seeds, crop rotation, avoid overwatering, improve drainage.",
            severity: "Very High",
            crops: ["Tomato", "Potato", "Eggplant", "Pepper"]
        },
        {
            name: "Rust Disease",
            image: diseaseImages[4],
            symptoms: "Orange, yellow, or reddish-brown pustules on leaves and stems. Leaves may yellow and drop.",
            causes: "Various rust fungi. Spreads through wind-borne spores in warm, humid conditions.",
            treatment: "Apply fungicides containing propiconazole or tebuconazole. Remove infected plant debris.",
            prevention: "Plant resistant varieties, ensure good air circulation, avoid overhead irrigation.",
            severity: "Medium to High",
            crops: ["Wheat", "Corn", "Coffee", "Beans"]
        },
        {
            name: "Anthracnose",
            image: "/diseases/citrus-scab-1.jpg", // use citrus scab image
            symptoms: "Dark, sunken lesions on fruits, leaves, and stems. Lesions may have pink or orange spore masses.",
            causes: "Colletotrichum fungi. Favored by warm, wet weather and poor air circulation.",
            treatment: "Apply copper-based fungicides, remove infected fruits and debris, improve air circulation.",
            prevention: "Use drip irrigation, mulch to prevent soil splash, plant resistant varieties.",
            severity: "Medium",
            crops: ["Mango", "Avocado", "Strawberry", "Pepper"]
        },
        {
            name: "Black Spot (Roses)",
            image: diseaseImages[6],
            symptoms: "Black circular spots on leaves, often with yellow halos. Leaves turn yellow and drop.",
            causes: "Diplocarpon rosae fungus. Thrives in warm, humid conditions with poor air circulation.",
            treatment: "Apply fungicides, remove infected leaves, prune for better air circulation.",
            prevention: "Water at soil level, ensure good spacing, choose resistant varieties, fall cleanup.",
            severity: "Medium",
            crops: ["Roses", "Other ornamental plants"]
        },
        {
            name: "Fusarium Wilt",
            image: diseaseImages[0],
            symptoms: "Yellowing and wilting of lower leaves, progressing upward. Brown discoloration in stem vascular tissue.",
            causes: "Fusarium oxysporum soil-borne fungus. Enters through roots and blocks water transport.",
            treatment: "No cure. Remove infected plants, soil solarization, use biological control agents.",
            prevention: "Use resistant varieties, crop rotation, improve soil drainage, avoid root damage.",
            severity: "High",
            crops: ["Tomato", "Cotton", "Banana", "Watermelon"]
        },
        {
            name: "Wheat Stripe Rust (Yellow Rust)",
            image: diseaseImages[1],
            symptoms: "Yellow to orange pustules arranged in stripes parallel to leaf veins. Severe infections cause leaf yellowing, premature senescence, and yield loss up to 70%.",
            causes: "Puccinia striiformis f. sp. tritici. Cool, moist conditions (10-15°C) favor infection. Long-distance spore dispersal by wind currents.",
            treatment: "Triazole fungicides (propiconazole, tebuconazole), strobilurin compounds, early application critical for effectiveness.",
            prevention: "Resistant wheat varieties with Yr genes, crop rotation, fungicide seed treatment, disease monitoring systems.",
            severity: "Very High",
            crops: ["Wheat", "Barley", "Triticale"],
            scientificName: "Puccinia striiformis f. sp. tritici",
            detectionMethod: "Spore trapping, molecular markers, satellite imagery, drone-based monitoring, AI disease recognition"
        },
        {
            name: "Rice Blast Disease",
            image: diseaseImages[2],
            symptoms: "Diamond-shaped lesions with gray centers and brown margins on leaves. Neck rot causes panicle breakage and significant yield loss.",
            causes: "Magnaporthe oryzae fungus. High humidity (>90%), moderate temperatures (25-28°C), and nitrogen-rich conditions promote infection.",
            treatment: "Systemic fungicides (tricyclazole, isoprothiolane), silicon fertilization, water management, resistant varieties.",
            prevention: "Blast-resistant cultivars with Pi genes, balanced fertilization, alternate wetting and drying, crop rotation.",
            severity: "Very High",
            crops: ["Rice", "Wheat", "Barley"],
            scientificName: "Magnaporthe oryzae",
            detectionMethod: "Microscopic identification, PCR diagnostics, remote sensing, smartphone-based apps, deep learning models"
        },
        {
            name: "Downy Mildew Complex",
            image: diseaseImages[3],
            symptoms: "Angular yellow patches on upper leaf surfaces with grayish-white sporangial growth on undersides. Systemic infection causes stunting and deformation.",
            causes: "Oomycete pathogens (Peronospora, Plasmopara species). Cool, humid conditions (15-20°C, >85% humidity) with leaf wetness periods.",
            treatment: "Systemic fungicides (metalaxyl, fosetyl-Al), copper compounds, biocontrol agents, cultural practices.",
            prevention: "Resistant varieties, proper spacing, drip irrigation, greenhouse ventilation, integrated disease management.",
            severity: "High",
            crops: ["Lettuce", "Spinach", "Cucumber", "Grapes", "Onion"],
            scientificName: "Peronospora destructor, Plasmopara viticola",
            detectionMethod: "Microscopy, molecular diagnostics, hyperspectral imaging, IoT sensors, predictive modeling"
        }
    ];

    const handleDiseaseSelect = (disease) => {
        setSelectedDisease(disease);
    };

    const getSeverityColor = (severity) => {
        switch (severity) {
            case 'Very High': return '#d32f2f';
            case 'High': return '#f57c00';
            case 'Medium': return '#fbc02d';
            default: return '#388e3c';
        }
    };

    return (
        <div className="disease-identification-container">
            <h2 className="disease-title">Agricultural Plant Disease Identification</h2>
            <p className="disease-subtitle">From Traditional Approaches to Modern Deep Learning Solutions</p>
            
            <div className="intro-section">
                <div className="modern-approach-info">
                    <h3>🤖 Modern Detection Technologies</h3>
                    <div className="tech-grid">
                        <div className="tech-item">
                            <strong>AI & Machine Learning:</strong> Convolutional Neural Networks (CNNs) for automated image-based disease recognition
                        </div>
                        <div className="tech-item">
                            <strong>Remote Sensing:</strong> Satellite and drone-based monitoring for early disease detection
                        </div>
                        <div className="tech-item">
                            <strong>Molecular Diagnostics:</strong> PCR, qPCR, and LAMP techniques for pathogen identification
                        </div>
                        <div className="tech-item">
                            <strong>IoT Integration:</strong> Smart sensors for real-time environmental monitoring and disease prediction
                        </div>
                    </div>
                </div>
            </div>
            
            <div className="disease-grid">
                {diseases.map((disease, index) => (
                    <div
                        key={index}
                        className="disease-card"
                        onClick={() => handleDiseaseSelect(disease)}
                    >
                        <img 
                            src={disease.image} 
                            alt={disease.name} 
                            className="disease-image"
                            loading="lazy"
                            onError={(e) => {
                                e.target.src = 'https://via.placeholder.com/400x200/2d5a3d/ffffff?text=Disease+Preview';
                            }}
                        />
                        <div className="disease-card-content">
                            <h3 className="disease-name">{disease.name}</h3>
                            <div 
                                className="severity-badge"
                                style={{ backgroundColor: getSeverityColor(disease.severity) }}
                            >
                                {disease.severity} Risk
                            </div>
                            <p className="disease-crops">
                                <strong>Affects:</strong> {disease.crops.join(', ')}
                            </p>
                            <p className="disease-preview">{disease.symptoms}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Disease Details Modal */}
            {selectedDisease && (
                <div className="disease-modal">
                    <div className="disease-modal-content">
                        <span className="close-modal" onClick={() => setSelectedDisease(null)}>
                            &times;
                        </span>
                        <div className="modal-header">
                            <h2>{selectedDisease.name}</h2>
                            <div 
                                className="severity-badge large"
                                style={{ backgroundColor: getSeverityColor(selectedDisease.severity) }}
                            >
                                {selectedDisease.severity} Risk
                            </div>
                        </div>
                        
                        <div className="modal-image-container">
                            <img 
                                src={selectedDisease.image} 
                                alt={selectedDisease.name} 
                                className="modal-disease-image"
                                loading="lazy"
                                onError={(e) => {
                                    e.target.src = 'https://via.placeholder.com/400x250/2d5a3d/ffffff?text=Disease+Image';
                                }}
                            />
                        </div>
                        
                        <div className="disease-details">
                            {selectedDisease.scientificName && (
                                <div className="detail-section">
                                    <h4>🧬 Scientific Name</h4>
                                    <p><em>{selectedDisease.scientificName}</em></p>
                                </div>
                            )}
                            
                            <div className="detail-section">
                                <h4>🔍 Symptoms & Diagnosis</h4>
                                <p>{selectedDisease.symptoms}</p>
                            </div>
                            
                            <div className="detail-section">
                                <h4>🦠 Pathogen & Epidemiology</h4>
                                <p>{selectedDisease.causes}</p>
                            </div>
                            
                            {selectedDisease.detectionMethod && (
                                <div className="detail-section">
                                    <h4>🔬 Detection Methods</h4>
                                    <p>{selectedDisease.detectionMethod}</p>
                                </div>
                            )}
                            
                            <div className="detail-section">
                                <h4>💊 Treatment & Management</h4>
                                <p>{selectedDisease.treatment}</p>
                            </div>
                            
                            <div className="detail-section">
                                <h4>🛡️ Prevention & Control</h4>
                                <p>{selectedDisease.prevention}</p>
                            </div>
                            
                            <div className="detail-section">
                                <h4>🌱 Host Plants</h4>
                                <p>{selectedDisease.crops.join(', ')}</p>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default DiseaseIdentification;
