import express from 'express';
import cors from 'cors';
import { mockCrcRoutes } from './services/mockCrc';
import { mockCmdRoutes } from './services/mockCmd';
import { internalAssessmentRoutes } from './services/internalAssessment';
import { coreBankingRoutes } from './services/coreBanking';

/**
 * Servidor que agrega todos os serviços mock em portas separadas:
 * - Mock CRC: porta 4051
 * - Mock CMD: porta 4052
 * - Internal Assessment: porta 4053
 * - Core Banking: porta 4054
 */

// Mock CRC - porta 4051
const crcApp = express();
crcApp.use(cors());
crcApp.use(express.json());
crcApp.use(mockCrcRoutes());
crcApp.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'mock-crc', port: 4051 });
});
crcApp.listen(4051, () => {
  console.log('[Mock CRC] Running on http://localhost:4051');
});

// Mock CMD - porta 4052
const cmdApp = express();
cmdApp.use(cors());
cmdApp.use(express.json());
cmdApp.use(mockCmdRoutes());
cmdApp.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'mock-cmd', port: 4052 });
});
cmdApp.listen(4052, () => {
  console.log('[Mock CMD] Running on http://localhost:4052');
});

// Internal Assessment - porta 4053
const assessmentApp = express();
assessmentApp.use(cors());
assessmentApp.use(express.json());
assessmentApp.use(internalAssessmentRoutes());
assessmentApp.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'internal-assessment', port: 4053 });
});
assessmentApp.listen(4053, () => {
  console.log('[Internal Assessment] Running on http://localhost:4053');
});

// Core Banking - porta 4054
const bankingApp = express();
bankingApp.use(cors());
bankingApp.use(express.json());
bankingApp.use(coreBankingRoutes());
bankingApp.listen(4054, () => {
  console.log('[Core Banking] Running on http://localhost:4054');
});

console.log('\n=== Mock Services Started ===');
console.log('Mock CRC:            http://localhost:4051');
console.log('Mock CMD:            http://localhost:4052');
console.log('Internal Assessment: http://localhost:4053');
console.log('Core Banking:        http://localhost:4054');
console.log('============================\n');
