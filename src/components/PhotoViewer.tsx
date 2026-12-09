import { cn } from "@/lib/utils";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

type PhotoViewerProps = {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  loading?: "eager" | "lazy";
  width?: number | string;
  height?: number | string;
};

const PhotoViewer = ({
  src,
  alt,
  className,
  imageClassName,
  loading,
  width,
  height,
}: PhotoViewerProps) => (
  <Dialog>
    <DialogTrigger asChild>
      <button
        type="button"
        aria-label={`Agrandir la photo : ${alt}`}
        className={cn("group block w-full cursor-zoom-in", className)}
      >
        <img
          src={src}
          alt={alt}
          loading={loading}
          width={width}
          height={height}
          className={cn(imageClassName)}
        />
      </button>
    </DialogTrigger>
    <DialogContent
      aria-describedby={undefined}
      className="max-w-[calc(100vw-2rem)] border-border bg-black/95 p-2 shadow-glow sm:rounded-xl md:max-w-[min(90vw,80rem)]"
    >
      <DialogTitle className="sr-only">{alt}</DialogTitle>
      <img
        src={src}
        alt={alt}
        className="max-h-[85vh] w-full object-contain"
      />
    </DialogContent>
  </Dialog>
);

export default PhotoViewer;
