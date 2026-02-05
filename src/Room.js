import { useState } from "react";
import LightSwitch from "./LightSwitch";

function Room() {
  // state to track light ON or OFF
  const [isLightOn, setIsLightOn] = useState(false);

  return (
    <div className="card p-4">
      <h2 className="mb-3">
        {isLightOn ? "The room is bright" : "The room is dark"}
      </h2>

      {/* Child component */}
      <LightSwitch
        isLightOn={isLightOn}
        setIsLightOn={setIsLightOn}
      />
    </div>
  );
}

export default Room;
