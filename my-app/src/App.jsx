function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-blue-200 to-blue-300 p-10">
      {/* Big Heading */}
      <h1 className="text-5xl font-extrabold text-center text-blue-900 mb-12 drop-shadow-lg">
        Welcome to 3D
      </h1>

      {/* Main Content: Text + 3D */}
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">
        
        {/* Left: Creative text section (no white box) */}
        <div className="md:w-1/2 text-blue-900 p-4">
          <h2 className="text-4xl font-bold mb-4 drop-shadow-md">🧠 What is 3D?</h2>
          <pre className="bg-white/30 backdrop-blur-lg p-6 rounded-lg shadow-lg font-sans text-blue-900 text-lg leading-relaxed whitespace-pre-wrap">
 

3D (Three-Dimensional) graphics bring life 
to visuals by adding depth alongside height and width. 
Unlike 2D images, which are flat, 3D objects can be 
rotated, zoomed, and viewed from multiple angles, 
just like real-world objects.

With technologies like WebGL, Three.js, and Model Viewer, 
we can now embed fully interactive 3D models directly 
into websites — like the astronaut you see here 👨‍🚀.

From game design to architecture, product showcases, 
and even education, 3D is shaping the future of 
digital interaction.
</pre>

        </div>

        {/* Right: 3D Object without blue box */}
        <div className="md:w-1/2 flex justify-center items-center">
          <model-viewer
            src="https://modelviewer.dev/shared-assets/models/Astronaut.glb"
            alt="3D astronaut"
            auto-rotate
            camera-controls
            style={{ width: "100%", height: "320px", borderRadius: "1rem", backgroundColor: "transparent" }}
          ></model-viewer>
        </div>
      </div>
    </div>
  );
}

export default App;