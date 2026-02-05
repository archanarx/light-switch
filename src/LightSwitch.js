function LightSwitch({ isLightOn, setIsLightOn }) {
  return (
    <button
      className="btn btn-primary"
      onClick={() => setIsLightOn(!isLightOn)}
    >
      {isLightOn ? "Turn OFF" : "Turn ON"}
    </button>
  );
}

export default LightSwitch;
