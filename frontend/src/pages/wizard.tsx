import { useState } from "react"
import { useRouter } from "next/router"
import { Button } from "@/components/ui/button"
import { Alert } from "@/components/ui/alert"
import StepIndicator from "@/components/wizard/StepIndicator"
import Step1BrandDNA from "@/components/wizard/Step1BrandDNA"
import Step2Strategy from "@/components/wizard/Step2Strategy"
import Step3Identity from "@/components/wizard/Step3Identity"
import Step4Upload from "@/components/wizard/Step4Upload"
import { api } from "@/lib/api"
import type { BrandFormData } from "@/types"

const STEPS = ["DNA", "Estrategia", "Identidade", "Assets"]

const emptyData: BrandFormData = {
  nome: "", nicho: "", produto: "", publico: "",
  objetivo_geral: "", observacoes: "", valores: "",
  tom_de_voz: "", cores_primaria: "#c96442", cores_secundaria: "#f5f4ed",
}

export default function Wizard() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [data, setData] = useState<BrandFormData>(emptyData)
  const [files, setFiles] = useState<File[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)

  const canAdvance = () => {
    switch (step) {
      case 1: return !!(data.nome && data.nicho && data.produto && data.publico)
      case 2: return !!(data.objetivo_geral && data.observacoes)
      case 3: return !!data.tom_de_voz
      case 4: return files.length >= 3 && files.length <= 10
      default: return false
    }
  }

  const handleSubmit = async () => {
    setLoading(true)
    setError("")
    try {
      await api.saveBrand(data, files)
      setSuccess(true)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Erro ao salvar marca")
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div className="max-w-lg mx-auto text-center py-16">
        <div className="text-5xl mb-4">✓</div>
        <h2 className="text-2xl font-serif font-medium mb-2">Marca salva com sucesso!</h2>
        <p className="text-muted-foreground mb-8">Sua marca foi configurada e a IA ja esta pronta para gerar conteudo.</p>
        <div className="flex gap-3 justify-center">
          <Button onClick={() => router.push("/post")}>Criar Post</Button>
          <Button variant="outline" onClick={() => router.push("/marcas")}>Ver Marcas</Button>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-serif font-medium mb-2">Configurar Marca</h1>
      <p className="text-muted-foreground mb-6">Passo {step} de 4</p>

      <StepIndicator currentStep={step} steps={STEPS} />

      {error && (
        <Alert className="mb-4 border-destructive/50 bg-destructive/5 text-destructive text-sm">
          {error}
        </Alert>
      )}

      <div className="space-y-6">
        {step === 1 && <Step1BrandDNA data={data} onChange={setData} />}
        {step === 2 && <Step2Strategy data={data} onChange={setData} />}
        {step === 3 && <Step3Identity data={data} onChange={setData} />}
        {step === 4 && <Step4Upload files={files} onFilesChange={setFiles} />}
      </div>

      <div className="flex justify-between mt-6">
        <Button variant="outline" onClick={() => setStep(step - 1)} disabled={step === 1}>
          Voltar
        </Button>
        {step < 4 ? (
          <Button onClick={() => setStep(step + 1)} disabled={!canAdvance()}>
            Proximo
          </Button>
        ) : (
          <Button onClick={handleSubmit} disabled={!canAdvance() || loading}>
            {loading ? "Salvando..." : "Finalizar e Treinar IA"}
          </Button>
        )}
      </div>
    </div>
  )
}
