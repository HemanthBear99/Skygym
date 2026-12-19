// Layered, projected discs form the edge, turned face and steel sleeve.
export default function Plate() {
  return (
    <svg className="plate" aria-hidden="true" viewBox="-320 -320 640 640">
      <defs>
        {[
          [
            "rim",
            "#202020",
            "#858585",
            "#282828",
            "#050505",
            "#222",
            "#060606",
          ],
          ["face", "#777", "#303030", "#161616", "#292929", "#090909"],
          [
            "steel",
            "#222",
            "#fff",
            "#757575",
            "#222",
            "#aaa",
            "#fafafa",
            "#333",
          ],
          ["edge", "#000", "#343434", "#080808", "#000", "#151515"],
          ["rubber", "#505050", "#212121", "#101010", "#080808"],
        ].map(([id, ...colors]) => (
          <linearGradient key={id} id={id} x2={id === "edge" ? 0 : ".6"} y2="1">
            {colors.map((c, i) => (
              <stop key={i} offset={i / (colors.length - 1)} stopColor={c} />
            ))}
          </linearGradient>
        ))}
        <path id="arc" d="M-146 0 A146 146 0 0 1 146 0" />
        <filter id="grain">
          <feTurbulence
            baseFrequency=".7"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
      </defs>
      <g transform="rotate(23) scale(.81 1) translate(-35 0)">
        {Array.from({ length: 38 }, (_, i) => (
          <circle
            key={i}
            cx={74 - i * 2}
            r={i === 0 ? 266 : 270}
            fill="url(#edge)"
            stroke={i % 8 === 0 ? "#ffffff12" : "none"}
          />
        ))}
        <g transform="rotate(-46)">
          {[
            [270, "rim"],
            [267, "face"],
            [247, "edge"],
            [244, "rim"],
            [239, "rubber"],
            [137, "edge"],
            [133, "rim"],
            [130, "face"],
            [104, "edge"],
            [102, "rubber"],
            [68, "rim"],
            [64, "edge"],
            [57, "steel"],
            [48, "edge"],
            [44, "steel"],
          ].map(([r, id]) => (
            <circle key={r} r={r} fill={"url(#" + id + ")"} />
          ))}
          <circle
            r="264"
            filter="url(#grain)"
            opacity=".17"
            style={{ clipPath: "circle(263px at 50% 50%)" }}
          />
          <circle r="39" cx="6" fill="#080808" />
          {[0, 180].map((a) => (
            <g key={a} transform={"rotate(" + a + ")"}>
              {[3, 0].map((y) => (
                <text
                  key={y}
                  transform={"translate(0 " + y + ")"}
                  fontFamily="Anton"
                  fontSize="72"
                  letterSpacing="3"
                  textAnchor="middle"
                  fill={y ? "#030303" : "#c5ff32"}
                >
                  <textPath href="#arc" startOffset="50%">
                    SKY GYM
                  </textPath>
                </text>
              ))}
              <g transform="translate(187 0)">
                <text
                  textAnchor="middle"
                  fontFamily="Anton"
                  fontSize="48"
                  fill="#ddd"
                >
                  20
                  <tspan x="0" dy="32" fontSize="30">
                    KG
                  </tspan>
                </text>
              </g>
              {[-65, 65].map((angle) => (
                <path
                  key={angle}
                  transform={"rotate(" + angle + ")"}
                  d="M-9 -226H9L6 -149H-6Z"
                  fill="url(#face)"
                  stroke="#111"
                />
              ))}
              <path
                d="M-78 -253Q0 -277 78 -253"
                fill="none"
                stroke="#c5ff32"
                strokeWidth="5"
              />
            </g>
          ))}
        </g>
      </g>
    </svg>
  );
}
