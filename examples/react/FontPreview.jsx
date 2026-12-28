import { useEffect, useState } from "react";
import FontForge from "@openlibsdev/font-forge";

export default function FontPreview({ family = "Lobster", bold = false, text = "The quick brown fox" }) {
  const [name, setName] = useState(null);

  // load the font, then use the name it is registered under
  useEffect(() => {
    let live = true;
    FontForge.defineGoogleFamily(family, [400, 700]);
    FontForge.useFamily(family, { bold }).then(n => { if (live) setName(n); });
    return () => { live = false; };
  }, [family, bold]);

  if (!name) return <p>Loading {family}…</p>;
  return <p style={{ fontFamily: `"${name}"`, fontSize: 48, margin: 0 }}>{text}</p>;
}
