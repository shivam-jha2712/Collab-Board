"use client";

import { colorToCss } from "@/lib/utils";
import { Color } from "@/types/canvas";

interface ColorPickerProps {
  onChange: (color: Color) => void;
}

export const ColorPicker = ({ onChange }: ColorPickerProps) => {
  return (
    <div role="group" aria-label="Canvas colors" className="editor-panel absolute bottom-2 left-1/2 z-10 flex w-max max-w-[calc(100%-7rem)] -translate-x-1/2 gap-1.5 overflow-x-auto p-2 lg:bottom-4 lg:max-w-[calc(100%-24rem)]">
      <ColorButton color={{ r: 0, g: 0, b: 0 }} onClick={onChange} />
      <ColorButton color={{ r: 128, g: 128, b: 128 }} onClick={onChange} />
      <ColorButton color={{ r: 192, g: 192, b: 192 }} onClick={onChange} />
      <ColorButton color={{ r: 255, g: 255, b: 255 }} onClick={onChange} />
      <ColorButton color={{ r: 128, g: 0, b: 0 }} onClick={onChange} />
      <ColorButton color={{ r: 255, g: 0, b: 0 }} onClick={onChange} />
      <ColorButton color={{ r: 128, g: 128, b: 0 }} onClick={onChange} />
      <ColorButton color={{ r: 255, g: 255, b: 0 }} onClick={onChange} />
      <ColorButton color={{ r: 0, g: 128, b: 0 }} onClick={onChange} />
      <ColorButton color={{ r: 0, g: 255, b: 0 }} onClick={onChange} />
      <ColorButton color={{ r: 0, g: 128, b: 128 }} onClick={onChange} />
      <ColorButton color={{ r: 0, g: 255, b: 255 }} onClick={onChange} />
      <ColorButton color={{ r: 0, g: 0, b: 128 }} onClick={onChange} />
      <ColorButton color={{ r: 0, g: 0, b: 255 }} onClick={onChange} />
      <ColorButton color={{ r: 128, g: 0, b: 128 }} onClick={onChange} />
      <ColorButton color={{ r: 255, g: 0, b: 255 }} onClick={onChange} />
      <ColorButton color={{ r: 165, g: 42, b: 42 }} onClick={onChange} />
      <ColorButton color={{ r: 210, g: 105, b: 30 }} onClick={onChange} />
      <ColorButton color={{ r: 255, g: 165, b: 0 }} onClick={onChange} />
      <ColorButton color={{ r: 255, g: 215, b: 0 }} onClick={onChange} />
      <ColorButton color={{ r: 34, g: 139, b: 34 }} onClick={onChange} />
      <ColorButton color={{ r: 0, g: 100, b: 0 }} onClick={onChange} />
      <ColorButton color={{ r: 70, g: 130, b: 180 }} onClick={onChange} />
      <ColorButton color={{ r: 100, g: 149, b: 237 }} onClick={onChange} />
    </div>
  );
};

// THis is going to send the selected color to the lastUsedColor
interface ColorButtonProps {
  onClick: (color: Color) => void;
  color: Color;
}

const ColorButton = ({ onClick, color }: ColorButtonProps) => {
  return (
    <button
      type="button"
      aria-label={colorToCss(color)}
      className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md transition-opacity hover:opacity-75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring"
      onClick={() => onClick(color)}
    >
      <div
        className="h-full w-full rounded-md border"
        style={{ background: colorToCss(color) }}
      />
    </button>
  );
};
