import { useRef, useState, useEffect } from 'react';

interface AvatarUploadProps {
    file: File | null;
    onChange: (file: File | null) => void;
    error?: string;
}

export const AvatarUpload = ({ file, onChange, error }: AvatarUploadProps) => {
    const inputRef = useRef<HTMLInputElement>(null);
    const [dragActive, setDragActive] = useState(false);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);

    useEffect(() => {
        if (file) {
            const url = URL.createObjectURL(file);
            setPreviewUrl(url);
            return () => URL.revokeObjectURL(url);
        } else {
            setPreviewUrl(null);
        }
    }, [file]);

    const handleDrag = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            onChange(e.dataTransfer.files[0]);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        e.preventDefault();
        if (e.target.files && e.target.files[0]) {
            onChange(e.target.files[0]);
        }
    };

    const removeImage = () => {
        onChange(null);
        if (inputRef.current) inputRef.current.value = "";
    }

    return (
        <div className="mb-6">
            <label className="block text-xl text-neutral-300 mb-2 text-left">Upload Avatar</label>
            <div
                className={`relative flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-xl cursor-pointer transition-colors overflow-hidden
            ${dragActive ? "border-orange-500 bg-neutral-700/50" : "border-neutral-500 bg-neutral-700/20 hover:bg-neutral-700/30"}
        `}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                onClick={() => !previewUrl && inputRef.current?.click()}
            >
                <input
                    ref={inputRef}
                    type="file"
                    className="hidden"
                    accept="image/png, image/jpeg"
                    onChange={handleChange}
                />

                {previewUrl ? (
                    <div className="flex flex-col items-center justify-center w-full h-full gap-2 p-2 relative z-10">
                        <div className="relative group">
                            <img src={previewUrl} alt="Preview" className="w-16 h-16 rounded-xl object-cover border-2 border-neutral-500 shadow-md" />
                        </div>
                        <div className="flex gap-4 mt-1 z-20 pointer-events-auto">
                            <button onClick={(e) => { e.stopPropagation(); removeImage(); }} className="px-2 py-1 bg-neutral-700/80 text-xs rounded text-neutral-300 hover:text-neutral-0 underline decoration-neutral-500 decoration-1 underline-offset-2">Remove image</button>
                            <button onClick={(e) => { e.stopPropagation(); inputRef.current?.click() }} className="px-2 py-1 bg-neutral-700/80 text-xs rounded text-neutral-300 hover:text-neutral-0 underline decoration-neutral-500 decoration-1 underline-offset-2">Change image</button>
                        </div>
                    </div>
                ) : (
                    <div className="flex flex-col items-center gap-4 pointer-events-none p-4">
                        <div className="bg-neutral-700/50 p-2 rounded-xl border border-neutral-500 shadow-sm">
                            <img src="/assets/images/icon-upload.svg" alt="" className="w-6 h-6 invert-0" />
                        </div>
                        <p className="text-neutral-300 text-lg">Drag and drop or click to upload</p>
                    </div>
                )}
            </div>

            {error ? (
                <div className="flex items-center gap-2 mt-3 text-orange-500 text-xs">
                    <img src="/assets/images/icon-info.svg" alt="" className="w-4 h-4" />
                    <span>{error}</span>
                </div>
            ) : (
                <div className="flex items-center gap-2 mt-3 text-neutral-500 text-xs text-left">
                    <img src="/assets/images/icon-info.svg" alt="" className="w-4 h-4 ml-0.5" />
                    <span>Upload your photo (JPG or PNG, max size: 500KB).</span>
                </div>
            )}
        </div>
    );
};
