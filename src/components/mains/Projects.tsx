import useCalculator from "../../hooks/useCalculator";

export default function Projects() {
  const { aRaw, setARaw, bRaw, setBRaw, out, outColor, add, sub, mul, div, pow, clearAll } = useCalculator();

  return (
    <main id="main">
      <h3>Projects</h3>

      <div id="side-desc">
        <img src="/lidartestbench.jpeg" alt="Lidar Testbench" />
        <p>
          <br />
          <br />
          Developed a ROS2-based LiDAR data collection system using Raspberry Pi and Jetson hardware in collaboration
          with Hyundai Motors.
        </p>
      </div>

      <div id="bottom-p">
        <h4>JavaScript Calculator</h4>
        <br />
        <br />

        <div className="calc-inputs">
          <input
            type="text"
            value={aRaw}
            onChange={(e) => setARaw(e.target.value)}
            placeholder="First number"
          />
          <input
            type="text"
            value={bRaw}
            onChange={(e) => setBRaw(e.target.value)}
            placeholder="Second number"
          />
        </div>

        <div className="calc-buttons">
          <button type="button" onClick={add}>
            +
          </button>
          <button type="button" onClick={sub}>
            -
          </button>
          <button type="button" onClick={mul}>
            *
          </button>
          <button type="button" onClick={div}>
            /
          </button>
          <button type="button" onClick={pow}>
            **
          </button>
          <button type="button" onClick={clearAll}>
            Clear
          </button>
        </div>

        <h3 id="output" style={{ color: outColor }}>
          {out}
        </h3>
      </div>
    </main>
  );
}