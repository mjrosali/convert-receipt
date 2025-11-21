import { useState } from 'react';
import CameraInput from './CameraInput';

function App() {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <div style={{padding: "20px"}}>
      <h2>Receipt Scanner</h2>
      <CameraInput onImageSelected={setSelectedImage}/>

      {selectedImage && (
        <p style={{ marginTop: "20px", color: "green" }}>
          ✔ Image ready for upload!
        </p>
      )}
    </div>
  )
}

export default App;
