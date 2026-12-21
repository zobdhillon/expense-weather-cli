
import { test } from "node:test";
import assert from "node:assert/strict";
import ExpenseManager from "../src/ExpenseManager.js";

test("adds an expense", () => {
    const manager = new ExpenseManager();
    const result = manager.addExpense("Food", 500);

    assert.equal(result.description, "Food");
    assert.equal(result.amount, 500);
});

test("calculates total expenses", () => {
    const manager = new ExpenseManager();
    manager.addExpense("Food", 500);
    manager.addExpense("Transport", 200);

    assert.equal(manager.getTotal(), 700);
});

test("rejects invalid amounts", () => {
    const manager = new ExpenseManager();

    assert.throws(() => manager.addExpense("Food", -50));
    assert.throws(() => manager.addExpense("Food", NaN));
    assert.throws(() => manager.addExpense("Food", 0));
});

test("rejects empty descriptions", () => {
    const manager = new ExpenseManager();

    assert.throws(() => manager.addExpense("", 100));
});

test("deletes an expense", () => {
    const manager = new ExpenseManager();
    manager.addExpense("Food", 500);

    manager.deleteExpense(1);

    assert.equal(manager.getExpenses().length, 0);
});

test("rejects deleting a missing expense", () => {
    const manager = new ExpenseManager();

    assert.throws(() => manager.deleteExpense(99));
});
