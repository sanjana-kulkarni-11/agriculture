import React, { useState } from "react";
import { useDropzone } from "react-dropzone";
import { MdCancel } from "react-icons/md";
import "./imageUpload.css";

function Img() {
  const [images, setImages] = useState([]);
  const [errormessage, setErrormessage] = useState("");
  const [fname, setName] = useState("");
  const [diseaseResult, setDiseaseResult] = useState(null); // State to store disease identification result

  const onDrop = (acceptedFiles) => {
    if (images.length + acceptedFiles.length > 5) {
      setErrormessage("5 images only");
      return;
    }
    setErrormessage("");
    const filePreviews = acceptedFiles.map((file) => ({
      file,
      preview: URL.createObjectURL(file),
    }));
    setImages((prevImages) => [...prevImages, ...filePreviews]);

    // Call disease identification function for each uploaded image
    filePreviews.forEach((img) => identifyDisease(img.file));
  };

  const identifyDisease = async (imageFile) => {
    const formData = new FormData();
    formData.append("file", imageFile);

    try {
      // Replace with your AI model or API endpoint
      const response = await fetch("http://localhost:5000/predict", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();
      setDiseaseResult(data); // Store the result
      console.log("Disease Identification Result:", data);
    } catch (error) {
      console.error("Error identifying disease:", error);
      setDiseaseResult({ error: "Failed to identify disease" });
    }
  };

  const cancelHandler = (ind) => {
    setImages((prevImages) => prevImages.filter((_, index) => index !== ind));
  };

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    multiple: true,
    accept: "image/*",
  });

  const submitHandler = () => {
    const formData = new FormData();
    images.forEach((img) => {
      formData.append("image", img.file);
    });
    formData.append("name", fname);

    fetch("http://localhost:3000/saveimage", {
      method: "POST",
      body: formData,
    })
      .then((response) => response.json())
      .then((data) => console.log("Image saved:", data))
      .catch((error) => console.error("Error saving image:", error));
  };

  return (
    <div className="upload-container">
      <input
        type="text"
        placeholder="Enter your name"
        onChange={(e) => setName(e.target.value)}
        className="username-input"
      />
      <div {...getRootProps()} className="drag-box">
        <input {...getInputProps()} />
        <p className="drag-text">Drag & Drop your images here</p>
        <p className="drag-text">or Click to Select Files</p>
      </div>
      {errormessage && <div>{errormessage}</div>}
      <div className="image-thumbnails">
        {images.map((img, index) => (
          <div className="thumbnail" key={index}>
            <img src={img.preview} alt="Preview" className="thumbnail-image" />
            <button className="cancel-btn" onClick={() => cancelHandler(index)}>
              <MdCancel />
            </button>
          </div>
        ))}
      </div>
      {diseaseResult && (
        <div className="disease-result">
          <h3>Disease Identification Result:</h3>
          {diseaseResult.error ? (
            <p>{diseaseResult.error}</p>
          ) : (
            <>
              <p>
                <strong>Disease:</strong> {diseaseResult.disease}
              </p>
              <p>
                <strong>Confidence:</strong> {diseaseResult.confidence}%
              </p>
            </>
          )}
        </div>
      )}
      <div>
        <button disabled={images.length === 0} onClick={submitHandler}>
          SUBMIT
        </button>
      </div>
    </div>
  );
}

export default Img; 