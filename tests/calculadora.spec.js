import { test, expect } from '@playwright/test';
import fs from 'fs';
import path from 'path';

// URL da calculadora
const URL = 'https://www3.bcb.gov.br/CALCIDADAO/publico/exibirFormAplicacaoDepositosRegulares.do?method=exibirFormAplicacaoDepositosRegulares';

// Função auxiliar para preencher formulário
async function preencherFormulario(page, meses, taxa, valor) {
  await page.fill('input[name="meses"]', meses);
  await page.fill('input[name="taxaJurosMensal"]', taxa);
  await page.fill('input[name="valorDepositoRegular"]', valor);
}


// CT01 - Cálculo válido

test('CT01 - Cálculo válido', async ({ page }) => {
  await page.goto(URL);

  await preencherFormulario(page, '12', '1', '100');

  await page.click('input[name="botaoCalcular"]');
  //validacao
  await expect(page.locator('input[name="valorFinal"]'))
    .not.toHaveValue('');
});
// CT02 - Campo vazio

test('CT02 - Campo vazio', async ({ page }) => {
  await page.goto(URL);

  await page.click('input[value="Calcular"]');

  await expect(page.locator('body')).toContainText('Informe');
});


// CT03 - Valor inválido (texto)

test('CT03 - Valor inválido', async ({ page }) => {
  await page.goto(URL);

  await preencherFormulario(page, '12', '1', 'abc');

  await page.click('input[name="botaoCalcular"]');

  await expect(page.locator('body'))
    .toContainText('deve ser um número');
});


// CT04 - Valor extremo

test('CT04 - Valor extremo', async ({ page }) => {
  await page.goto(URL);

  await preencherFormulario(page, '9999', '99', '999999999');

  await page.click('input[value="Calcular"]');

  const resultado = page.locator('input[name="valorFinal"]');
  await expect(resultado).not.toHaveValue('');
});


// CT05 - Teste com CSV

test('CT05 - Teste com massa de dados CSV', async ({ page }) => {
  const filePath = path.resolve('data/dados.csv');
  const file = fs.readFileSync(filePath, 'utf-8');

  const linhas = file.split('\n').slice(1); // remove cabeçalho

  for (const linha of linhas) {
    const [meses, taxa, valor] = linha.split(',');

    await page.goto(URL);

    await preencherFormulario(page, meses, taxa, valor);

    await page.click('input[value="Calcular"]');

    const resultado = page.locator('input[name="valorFinal"]');
    await expect(resultado).not.toHaveValue('');
  }
});