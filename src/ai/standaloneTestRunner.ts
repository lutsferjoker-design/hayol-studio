// Automated unit test runner invoked on boot inside main.ts
import { runAssetLibraryTests } from '../assets/assetLibraryTests';
import { runAIIntegrationTests } from './aiIntegrationTests';

export function runAllAppTests() {
  const assetTests = runAssetLibraryTests();
  const aiTests = runAIIntegrationTests();
  return {
    passed: assetTests.passed && aiTests.passed,
    assetTests,
    aiTests,
  };
}
