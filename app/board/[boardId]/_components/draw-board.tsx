"use client";

import { useState, type ComponentType } from "react";
import { Button } from "@/components/ui/button";
import { Pencil } from "lucide-react";

export const DrawBoard = () => {
  const [Editor, setEditor] = useState<ComponentType | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const handleExcalidrawOpen = async () => {
    setLoading(true);
    setError(false);
    try {
      const { default: ExcalidrawEditor } = await import("./excalidraw-editor");
      setEditor(() => ExcalidrawEditor);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Button
        variant="outline"
        aria-label="Open Excalidraw"
        className="editor-panel absolute bottom-2 right-2 z-20 gap-2 px-3 lg:bottom-4 lg:right-4"
        onClick={handleExcalidrawOpen}
        disabled={loading || Editor !== null}
      >
        <Pencil aria-hidden="true" className="h-4 w-4" />
        <span className="hidden lg:inline">Open Excalidraw</span>
      </Button>

      {loading && <span role="status" className="sr-only">Loading Excalidraw</span>}
      {error && (
        <p role="alert" className="editor-panel absolute bottom-16 right-2 z-20 max-w-xs p-3 text-sm">
          Excalidraw couldn’t load. You can retry or keep working on the board.
        </p>
      )}
      {Editor && (
        <div className="absolute inset-0 z-30">
          <Editor />
        </div>
      )}
    </div>
  );
};
