
function ThemeButton({ darkMode, onToggle }) {
  return (
    <button id="themeButton" onClick={onToggle}>
      {darkMode ? "Jasny motyw" : "Ciemny motyw"}
    </button>
  );
}

export default ThemeButton;
