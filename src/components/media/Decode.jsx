import { useLayoutEffect, useRef } from "react";
import { decodeOnArrival } from "./scramble";

/**
 * A short line of text that resolves out of random characters when it scrolls
 * into view. For names, headings and labels; running text stays still.
 */
function Decode({ as: Tag = "span", className = "", children, ...rest }) {
  const host = useRef(null);
  const real = useRef(null);

  useLayoutEffect(() => decodeOnArrival(host.current, real.current), []);

  return (
    <Tag ref={host} className={`decode ${className}`} {...rest}>
      <span ref={real}>{children}</span>
    </Tag>
  );
}

export default Decode;
