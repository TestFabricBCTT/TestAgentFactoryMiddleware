import { Router, Request, Response } from 'express';

/**
 * Serviço de Avaliação Interna de Imóveis
 * Realiza avaliação mock de propriedades para crédito habitação
 * Retorna valor de avaliação e condição do imóvel
 */
export function internalAssessmentRoutes(): Router {
  const router = Router();

  router.post('/api/assessment/evaluate', async (req: Request, res: Response) => {
    const { propertyId, propertyValue, address, type } = req.body;

    if (!propertyId || !propertyValue) {
      return res.status(400).json({ error: 'Missing propertyId or propertyValue' });
    }

    console.log(`[Internal Assessment] Evaluating property ${propertyId}: ${propertyValue}€ (${type})`);

    // Simular delay de avaliação
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Gerar valor de avaliação (variação de ±5%)
    const variance = 0.9 + Math.random() * 0.1; // 0.9 a 1.0
    const assessmentValue = parseFloat((propertyValue * variance).toFixed(2));

    // Determinar condição (mock)
    const conditions = ['excellent', 'good', 'fair', 'poor'];
    const condition = conditions[Math.floor(Math.random() * conditions.length)];

    // Gerar notas do avaliador
    const notes = {
      location: 'Good access to public transportation',
      structure: 'Building in good condition',
      amenities: 'Modern finishes and appliances',
      risks: condition === 'poor' ? 'Requires some renovation' : 'No major issues identified'
    };

    const result = {
      propertyId,
      requestedValue: propertyValue,
      assessmentValue,
      condition,
      notes,
      evaluatedAt: new Date().toISOString(),
      evaluator: 'Internal Assessment Team',
      validUntil: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString() // 90 dias
    };

    console.log(`[Internal Assessment] Result: ${assessmentValue}€ (${condition})`);

    res.json(result);
  });

  router.get('/api/assessment/:propertyId', (req: Request, res: Response) => {
    // Mock: retornar avaliação existente
    res.json({
      propertyId: req.params.propertyId,
      message: 'No assessment found. Please submit evaluation request.'
    });
  });

  return router;
}
