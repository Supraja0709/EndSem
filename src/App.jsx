import React, { useState } from "react";
import "./App.css";

function App() {
  const [selectedImage, setSelectedImage] = useState(null);

  // Add any images you want in public folder
  const images = [
    "/4.jpeg",
    "/5.png",
    "/6.jpeg",
    "/IVY.png",
  ];

  return (
    <div className="container">

      <h1 className="title">Student Project Showcase</h1>
      <p className="subtitle">Explore creative work by our students</p>

      {/* Image Grid */}
      <div className="gallery">
        {images.map((img, index) => (
          <div key={index} className="card" onClick={() => setSelectedImage(img)}>
            <img src={img} alt="project" className="photo" />
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedImage && (
        <div className="modal" onClick={() => setSelectedImage(null)}>
          <img src={selectedImage} className="modal-image" alt="" />
        </div>
      )}
    </div>
  );
}

export default App;
