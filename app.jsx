/* Simplified entry point — runs the Drop flow full-screen with the "safe" variant.
   No toolbar, no tweaks panel, no view switcher. */

const App = () => {
  return (
    <div style={{
      position: "fixed", inset: 0, background: "#FBF8F3", overflow: "hidden",
      fontFamily: "Poppins, sans-serif",
    }}>
      <DropFlow variant="safe" />
    </div>
  );
};

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
