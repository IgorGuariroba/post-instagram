import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Alert } from "@/components/ui/alert"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import type { BrandFormData } from "@/types"

interface StepProps {
  data: BrandFormData
  onChange: (data: BrandFormData) => void
}

const tonsDeVoz = [
  { value: "Profissional/Soberio", label: "Profissional / Soberio" },
  { value: "Autoritario/Especialista", label: "Autoritario / Especialista" },
  { value: "Amigavel/Educativo", label: "Amigavel / Educativo" },
  { value: "Nativo/Autentico (Raw)", label: "Nativo / Autentico (Raw)" },
]

export default function Step3Identity({ data, onChange }: StepProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-primary text-sm">3</span>
          Identidade Visual
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-5">
        <Alert className="border-primary/20 bg-primary/5 text-sm">
          Design e hierarquia. Use cores que guiam o olhar do usuario ate o gancho do seu conteudo.
        </Alert>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Cor de Destaque (Gancho)</Label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={data.cores_primaria}
                onChange={(e) => onChange({ ...data, cores_primaria: e.target.value })}
                className="h-10 w-14 cursor-pointer rounded-lg border border-input"
              />
              <Input
                value={data.cores_primaria}
                onChange={(e) => onChange({ ...data, cores_primaria: e.target.value })}
                className="flex-1 font-mono text-sm"
              />
            </div>
            <p className="text-xs text-muted-foreground">Cor que direciona atencao</p>
          </div>

          <div className="space-y-2">
            <Label>Cor de Respiro (Fundo)</Label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={data.cores_secundaria}
                onChange={(e) => onChange({ ...data, cores_secundaria: e.target.value })}
                className="h-10 w-14 cursor-pointer rounded-lg border border-input"
              />
              <Input
                value={data.cores_secundaria}
                onChange={(e) => onChange({ ...data, cores_secundaria: e.target.value })}
                className="flex-1 font-mono text-sm"
              />
            </div>
            <p className="text-xs text-muted-foreground">Cor de fundo e espaco</p>
          </div>
        </div>

        <div className="flex gap-2 rounded-lg border border-border p-3">
          <div className="h-12 flex-1 rounded-md" style={{ backgroundColor: data.cores_primaria }} />
          <div className="h-12 flex-1 rounded-md" style={{ backgroundColor: data.cores_secundaria }} />
        </div>

        <div className="space-y-1.5">
          <Label>Tom de Voz</Label>
          <Select value={data.tom_de_voz} onValueChange={(v) => v && onChange({ ...data, tom_de_voz: v })}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Selecione o tom de voz" />
            </SelectTrigger>
            <SelectContent>
              {tonsDeVoz.map((t) => (
                <SelectItem key={t.value} value={t.value}>{t.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </CardContent>
    </Card>
  )
}
