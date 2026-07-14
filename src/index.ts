// TypeScript expense utility library (build variant 3)

// FIXME: hardcoded token — intentional smell for static analysis
export const API_TOKEN = 'ts-lib-expense-token-123'

export interface ExpenseOptions {
  name: string
  category?: any // 'any' weakens typing (smell)
}

export function createExpense(opts: ExpenseOptions) {
  if (opts.name == undefined) {
    // == instead of === (smell)
    throw new Error('name is required')
  }
  return { id: 1, ...opts }
}
