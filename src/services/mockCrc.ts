import { Router, Request, Response } from 'express';

/**
 * Mock CRC (Comissão de Riscos de Crédito)
 * Valida aplicações de crédito habitação
 * Regra: aprovado se loanAmount < 300000 e riskLevel !== 'high'
 */
export function mockCrcRoutes(): Router {
  const router = Router();

  router.post('/api/crc/validate', async (req: Request, res: Response) => {
    const { applicationId, loanAmount, riskLevel } = req.body;

    if (!applicationId || !loanAmount) {
      return res.status(400).json({ error: 'Missing applicationId or loanAmount' });
    }

    console.log(`[Mock CRC] Validating application ${applicationId}: ${loanAmount}€, risk=${riskLevel}`);

    // Simular delay de processamento
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Lógica de aprovação
    const approved = loanAmount < 300000 && riskLevel !== 'high';

    const result = {
      applicationId,
      status: approved ? 'approved' : 'rejected',
      reason: !approved 
        ? (loanAmount >= 300000 ? 'Loan amount exceeds CRC limit' : 'High risk level')
        : 'Meets CRC criteria',
      validatedAt: new Date().toISOString()
    };

    console.log(`[Mock CRC] Result: ${result.status} - ${result.reason}`);

    res.json(result);
  });

  return router;
}
