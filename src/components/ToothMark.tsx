export const TOOTH_PATH =
  "M100 14C58 14 26 42 26 85c0 27 8 41 14 65 6 25 8 62 16 86 5 15 21 16 27 2 8-19 10-53 17-67 7 14 9 48 17 67 6 14 22 13 27-2 8-24 10-61 16-86 6-24 14-38 14-65 0-43-32-71-74-71Z";

type Props = {
  className?: string;
  stroke?: string;
  fill?: string;
  strokeWidth?: number;
};

/** Minimal anatomically-shaped tooth outline. Not a mascot, not a character. */
export default function ToothMark({
  className = "",
  stroke = "currentColor",
  fill = "none",
  strokeWidth = 6,
}: Props) {
  return (
    <svg viewBox="0 0 200 260" className={className} aria-hidden="true" focusable="false">
      <path
        d={TOOTH_PATH}
        fill={fill}
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
    </svg>
  );
}
