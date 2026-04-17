import type { BrandFormData, PostGenerateParams, PostGenerateResult } from "@/types"

const API_BASE = process.env.NEXT_PUBLIC_API_URL || ""

export const api = {
  async saveBrand(data: BrandFormData, files: File[]): Promise<{ message: string; paths: string[] }> {
    const formData = new FormData()
    const fields: (keyof BrandFormData)[] = [
      "nome", "nicho", "produto", "publico", "objetivo_geral",
      "observacoes", "valores", "tom_de_voz", "cores_primaria", "cores_secundaria",
    ]
    fields.forEach((key) => formData.append(key, data[key]))
    files.forEach((file) => formData.append("files", file))

    const res = await fetch(`${API_BASE}/api/brand/save`, { method: "POST", body: formData })
    if (!res.ok) {
      const err = await res.json().catch(() => ({}))
      throw new Error(err.detail || "Erro ao salvar marca")
    }
    return res.json()
  },

  async getBrands(): Promise<string[]> {
    const res = await fetch(`${API_BASE}/api/brands`)
    if (!res.ok) throw new Error("Erro ao buscar marcas")
    const data = await res.json()
    return data.brands
  },

  async generatePost(params: PostGenerateParams): Promise<PostGenerateResult> {
    const query = new URLSearchParams(Object.entries(params)).toString()
    const res = await fetch(`${API_BASE}/api/post/generate?${query}`, { method: "POST" })
    if (!res.ok) {
      const err = await res.json().catch(() => ({}))
      throw new Error(err.detail || "Erro ao gerar post")
    }
    return res.json()
  },
}
