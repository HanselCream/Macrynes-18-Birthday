import { Upload } from "lucide-react";
import { useState, useRef } from "react";

interface ImageUploadProps {
  label: string;
  className?: string;
  defaultSrc?: string;
  aspectRatio?: string;
}

const ImageUpload = ({ label, className = "", defaultSrc, aspectRatio = "aspect-[3/4]" }: ImageUploadProps) => {
  const [src, setSrc] = useState<string | null>(defaultSrc || null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setSrc(url);
    }
  };

  return (
    <div
      className={`relative group cursor-pointer overflow-hidden rounded-lg border-2 border-dashed border-border hover:border-primary/50 transition-colors ${aspectRatio} ${className}`}
      onClick={() => inputRef.current?.click()}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleChange}
      />
      {src ? (
        <img src={src} alt={label} className="w-full h-full object-cover" />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-muted/50">
          <Upload className="w-8 h-8 text-muted-foreground" />
          <span className="text-sm text-muted-foreground font-body text-center px-4">{label}</span>
        </div>
      )}
      {src && (
        <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <span className="text-sm text-foreground font-body">Change Photo</span>
        </div>
      )}
    </div>
  );
};

export default ImageUpload;
