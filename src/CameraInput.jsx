import { useState } from "react";

export default function CameraInput({ onImageSelected }) {
    const [preview, setPreview] = useState(null);
    const handleCapture = (event) => {
        const file = event.target.files[0];
        if (!file)
            return;

        // preview
        const imageUrl = URL.createObjectURL(file);
        setPreview(imageUrl);

        //pass file to parent
        onImageSelected(file);
    }
    return(
        <div style={{padding: "20px"}}>
            <h3>Take a Receipt Photo</h3>

            <input
                type="file"
                accept="image/*"
                capture="environment"
                onChange={handleCapture}
            />

            {preview && (
                <div style={{marginTop: "10px"}}>
                    <p>Preview:</p>
                    <img
                        src={preview}
                        alt="preview"
                        style={{width: "250px", borderRadius: "8px"}}
                    />
                </div>
            )}
        </div>
    );
}