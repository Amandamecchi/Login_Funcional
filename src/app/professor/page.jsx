import { verificarAcesso } from '@/libs/auth';

export default async function AlunoPage() {
    await verificarAcesso(['aluno']);

    return <h1>Área do Professor</h1>
    
}