import { useState } from "react";
import "./index.css";

function App() {
  const [prompt, setPrompt] = useState("");
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const generateImage = async () => {
    if (!prompt.trim()) return;

    setLoading(true);
    setError(null);
    setImage(null);

    try {
      // 🔥 Try AI image API first
      const response = await fetch(
        `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?nologo=true`
      );

      if (!response.ok) throw new Error("API failed");

      const blob = await response.blob();
      const imageUrl = URL.createObjectURL(blob);
      setImage(imageUrl);
    } catch (err) {
      console.log("Primary API failed, using fallback...");

      try {
        // 🔥 Fallback (always works)
        const fallback = await fetch(
          `https://dummyimage.com/512x512/000/fff&text=${encodeURIComponent(
            prompt
          )}`
        );

        const blob = await fallback.blob();
        const imageUrl = URL.createObjectURL(blob);
        setImage(imageUrl);
      } catch (fallbackErr) {
        console.error("Fallback also failed:", fallbackErr);
        setError("Failed to generate image. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      generateImage();
    }
  };

  return (
    <div className="container">
      <h1>DreamStudio</h1>
      <p className="subtitle">
        Transform your imagination into stunning visuals with AI
      </p>

      <div className="input-group">
        <input
          type="text"
          placeholder="A cat in space, neon lights..."
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          onKeyDown={handleKeyPress}
          disabled={loading}
        />

        <button onClick={generateImage} disabled={loading || !prompt.trim()}>
          {loading ? "Generating..." : "Generate Magic"}
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="result-container">
        {loading ? (
          <p className="placeholder-text">Generating your image...</p>
        ) : image ? (
          <img src={image} alt="Generated" className="result-image" />
        ) : (
          <p className="placeholder-text">
            Your masterpiece will appear here
          </p>
        )}
      </div>
    </div>
  );
}

export default App;
