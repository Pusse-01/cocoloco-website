interface WaveDividerProps {
  fillColor?: string;
  flip?: boolean;
}

export default function WaveDivider({
  fillColor = "#8A9E7C",
  flip = false,
}: WaveDividerProps) {
  return (
    <div
      style={{
        transform: flip ? "rotate(180deg)" : undefined,
        lineHeight: 0,
      }}
    >
      <svg
        viewBox="0 0 1440 72"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        style={{ display: "block", width: "100%", height: "72px" }}
      >
        <path
          d="M0,36 C180,72 360,0 540,36 C720,72 900,0 1080,36 C1260,72 1380,18 1440,36 L1440,72 L0,72 Z"
          fill={fillColor}
        />
      </svg>
    </div>
  );
}
