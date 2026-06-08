import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

const useClientPortal = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return () => {};

  return (JSXChildrenToRender) =>
    createPortal(JSXChildrenToRender, document.body);
};

export default useClientPortal;
