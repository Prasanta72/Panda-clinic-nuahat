import { REMOTE } from "../lib/clinic";

type Props = {
  name: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  style?: React.CSSProperties;
};

/**
 * Renders one of the clinic's real photographs.
 *
 * Every source resolves to an exact raw.githubusercontent.com URL from
 * REMOTE — there are no local paths and no placeholders anywhere.
 */
export default function Img({ name, alt, className, priority, style }: Props) {
  const src = REMOTE[name];
  if (!src) return null;

  return (
    <img
      src={src}
      alt={alt}
      width={1254}
      height={1254}
      loading={priority ? "eager" : "lazy"}
      decoding={priority ? "sync" : "async"}
      fetchPriority={priority ? "high" : "auto"}
      draggable={false}
      className={className}
      style={style}
    />
  );
}
