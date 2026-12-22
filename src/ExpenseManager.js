import { ValidationError, NotFoundError } from "./errors.js";

class ExpenseManager {
    #expenses = [];
    #nextId = 1;

    addExpense(description, amount) {
        if (typeof description !== "string" || description.trim().length < 2) {
            throw new ValidationError("Description must contain at least 2 characters.");
        }

        if (typeof amount !== "number" || !Number.isFinite(amount) || amount <= 0) {
            throw new ValidationError("Amount must be a positive number.");
        }

        const expense = {
            id: this.#nextId++,
            description: description.trim(),
            amount
        };

        this.#expenses.push(expense);
        return expense;
    }

    getExpenses() {
        return this.#expenses.map(expense => ({ ...expense }));
    }

    getTotal() {
        return this.#expenses.reduce((total, expense) => total + expense.amount, 0);
    }

    deleteExpense(id) {
        const index = this.#expenses.findIndex(expense => expense.id === id);

        if (index === -1) {
            throw new NotFoundError("Expense not found.");
        }

        return this.#expenses.splice(index, 1)[0];
    }
}

export default ExpenseManager;