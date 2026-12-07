import { useState } from "react";

/**
 * 1. Attach the input field to state
 *
 */
export default function Memo({ init }: { init: string }) {
  const [name, setName] = useState<string>(init);

  return (
    <>
      <h1>Memo</h1>
      <input type="text" value={name} />
    </>
  );
}
