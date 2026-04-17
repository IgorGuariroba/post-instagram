import { useEffect, useState } from "react"
import { useRouter } from "next/router"
import PostForm from "@/components/post/PostForm"

export default function PostPage() {
  const router = useRouter()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-serif font-medium mb-2">Criar Novo Post</h1>
      <p className="text-muted-foreground mb-8">
        Selecione uma marca e configure o post para gerar conteudo automaticamente.
      </p>
      <PostForm />
    </div>
  )
}
