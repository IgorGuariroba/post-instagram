import { useRef, useState, useEffect } from "react"
import { Upload, X } from "lucide-react"
import { Label } from "@/components/ui/label"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Alert } from "@/components/ui/alert"

interface Step4Props {
  files: File[]
  onFilesChange: (files: File[]) => void
}

export default function Step4Upload({ files, onFilesChange }: Step4Props) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [dragActive, setDragActive] = useState(false)
  const [previews, setPreviews] = useState<string[]>([])

  useEffect(() => {
    const urls = files.map((f) => URL.createObjectURL(f))
    setPreviews(urls)
    return () => urls.forEach((url) => URL.revokeObjectURL(url))
  }, [files])

  const addFiles = (newFiles: FileList | null) => {
    if (!newFiles) return
    const combined = [...files, ...Array.from(newFiles)].slice(0, 10)
    onFilesChange(combined)
  }

  const removeFile = (index: number) => {
    onFilesChange(files.filter((_, i) => i !== index))
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setDragActive(false)
    addFiles(e.dataTransfer.files)
  }

  const count = files.length
  const valid = count >= 3 && count <= 10

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-primary text-sm">4</span>
          Assets e Treinamento
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-5">
        <Alert className="border-primary/20 bg-primary/5 text-sm">
          A IA precisa de volume para identificar padroes. Envie entre 3 e 10 imagens que representam o design desejado.
        </Alert>

        <div className="space-y-2">
          <Label>Imagens de Referencia</Label>
          <div
            onDragOver={(e) => { e.preventDefault(); setDragActive(true) }}
            onDragLeave={() => setDragActive(false)}
            onDrop={handleDrop}
            onClick={() => inputRef.current?.click()}
            className={`flex cursor-pointer flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed p-8 transition-colors ${
              dragActive ? "border-primary bg-primary/5" : "border-border hover:border-primary/50 hover:bg-secondary/50"
            }`}
          >
            <Upload className={`h-8 w-8 ${dragActive ? "text-primary" : "text-muted-foreground"}`} />
            <div className="text-center">
              <p className="text-sm font-medium">Arraste imagens aqui ou clique para selecionar</p>
              <p className="text-xs text-muted-foreground mt-1">PNG, JPG ou JPEG (maximo 10)</p>
            </div>
          </div>
          <input
            ref={inputRef}
            type="file"
            multiple
            accept="image/png,image/jpeg,image/jpg"
            onChange={(e) => addFiles(e.target.files)}
            className="hidden"
          />
        </div>

        {count > 0 && (
          <p className={`text-sm ${valid ? "text-primary" : "text-destructive"}`}>
            {count}/10 imagens selecionadas {count < 3 && "(minimo 3)"}
          </p>
        )}

        {previews.length > 0 && (
          <div className="grid grid-cols-3 gap-3">
            {previews.map((src, i) => (
              <div key={i} className="group relative aspect-square rounded-lg overflow-hidden border border-border">
                <img src={src} alt={`Referencia ${i + 1}`} className="h-full w-full object-cover" />
                <button
                  onClick={(e) => { e.stopPropagation(); removeFile(i) }}
                  className="absolute top-1 right-1 flex h-6 w-6 items-center justify-center rounded-full bg-black/60 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X className="h-3 w-3" />
                </button>
                <span className="absolute bottom-1 left-1 rounded bg-black/50 px-1.5 py-0.5 text-[10px] text-white">
                  {files[i]?.name.length > 12 ? files[i].name.slice(0, 12) + "..." : files[i]?.name}
                </span>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
