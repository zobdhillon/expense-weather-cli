
import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";
import ExpenseManager from "./src/ExpenseManager.js";
import WeatherService from "./src/WeatherService.js";

const rl = createInterface({ input: stdin, output: stdout });

const expenses = new ExpenseManager();
const weather = new WeatherService();

async function main() {
    let running = true;

    while (running) {
        console.log(`
===== EXPENSE & WEATHER CLI =====
1. Add Expense
2. View Expenses
3. View Total
4. Delete Expense
5. Check Weather
6. Exit
`);

        const choice = await rl.question("Choose an option: ");

        try {
            switch (choice) {
                case "1": {
                    const description = await rl.question("Description: ");
                    const amount = Number(await rl.question("Amount: "));
                    console.log("Added:", expenses.addExpense(description, amount));
                    break;
                }

                case "2":
                    console.table(expenses.getExpenses());
                    break;

                case "3":
                    console.log("Total expenses:", expenses.getTotal());
                    break;

                case "4": {
                    const id = Number(await rl.question("Expense ID: "));
                    console.log("Deleted:", expenses.deleteExpense(id));
                    break;
                }

                case "5": {
                    const city = await rl.question("Enter city: ");
                    console.log("Fetching weather...");
                    const result = await weather.getWeather(city);
                    console.log(result);
                    break;
                }

                case "6":
                    running = false;
                    console.log("Goodbye!");
                    break;

                default:
                    console.log("Invalid menu option.");
            }
        } catch (error) {
            console.error("Error:", error.message);
        }
    }

    rl.close();
}

main().catch(error => {
    console.error(error);
    rl.close();
});
