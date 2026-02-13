import { Router, Request, Response } from 'express';

/**
 * Mock CMD (Conselho Macro-Directivo)
 * Valida aplicações de crédito habitação de alto valor
 * Regra: aprovado se loanAmount < 500000
 */
export function mockCmdRoutes(): Router {
  const router = Router();

  router.post('/api/cmd/validate', async (req: Request, res: Response) => {
    const { applicationId, loanAmount, clientProfile } = req.body;

    if (!applicationId || !loanAmount) {
      return res.status(400).json({ error: 'Missing applicationId or loanAmount' });
    }

    console.log(`[Mock CMD] Validating application ${applicationId}: ${loanAmount}€`);

    // Simular delay de processamento (decisão estratégica demora mais)
    await new Promise(resolve => setTimeout(resolve, 3000));

    // Lógica de aprovação
    const approved = loanAmount < 500000;

    const result = {
      applicationId,
      status: approved ? 'approved' : 'rejected',
      reason: !approved 
        ? 'Loan amount requires board special approval'
        : 'Within CMD approval limits',
      validatedAt: new Date().toISOString(),
      boardMembers: ['Director A', 'Director B', 'Director C']
    };

    console.log(`[Mock CMD] Result: ${result.status} - ${result.reason}`);

    res.json(result);
  });

  return router;
}
