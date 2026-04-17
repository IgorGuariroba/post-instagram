import { useState } from "react"
import { Copy, Download, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import type { PostGenerateResult } from "@/types"

interface PostResultProps {
  result: PostGenerateResult
}

export default function PostResult({ result }: PostResultProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(result.legenda)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const imageUrl = result.image_url
    ? `http://localhost:8000/static/${result.image_url.replace(/^assets\//, "")}`
    : null

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg">Legenda Sugerida</CardTitle>
          <Button variant="outline" size="sm" onClick={handleCopy}>
            {copied ? <Check className="h-3.5 w-3.5 mr-1.5" /> : <Copy className="h-3.5 w-3.5 mr-1.5" />}
            {copied ? "Copiado" : "Copiar"}
          </Button>
        </CardHeader>
        <CardContent>
          <p className="whitespace-pre-wrap text-sm leading-relaxed">{result.legenda}</p>
        </CardContent>
      </Card>

      {result.error && (
        <Card className="border-destructive/50">
          <CardContent className="py-4 text-destructive text-sm">{result.error}</CardContent>
        </Card>
      )}

      {imageUrl && (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg">Imagem Gerada</CardTitle>
            <a href={imageUrl} download>
              <Button variant="outline" size="sm">
                <Download className="h-3.5 w-3.5 mr-1.5" />
                Baixar
              </Button>
            </a>
          </CardHeader>
          <CardContent>
            <img
              src={imageUrl}
              alt="Imagem gerada"
              className="w-full max-w-md mx-auto rounded-lg border border-border"
            />
          </CardContent>
        </Card>
      )}
    </div>
  )
}
