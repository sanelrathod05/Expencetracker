import java.util.ArrayList;
import java.util.Scanner;

class Expense {
    private double amount;
    private String category;
    private String note;

    public Expense(double amount, String category, String note) {
        this.amount = amount;
        this.category = category;
        this.note = note;
    }

    public double getAmount() {
        return amount;
    }

    public String getCategory() {
        return category;
    }

    public String getNote() {
        return note;
    }

    @Override
    public String toString() {
        return "Amount: ₹" + amount + " | Category: " + category + " | Note: " + note;
    }
}

public class ExpenseTracker {
    private static ArrayList<Expense> expenses = new ArrayList<>();

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int choice;

        do {
            System.out.println("\n====== Expense Tracker ======");
            System.out.println("1. Add Expense");
            System.out.println("2. View All Expenses");
            System.out.println("3. Show Total Expenses");
            System.out.println("4. Exit");
            System.out.print("Enter your choice: ");
            choice = sc.nextInt();
            sc.nextLine(); // consume newline

            switch (choice) {
                case 1:
                    addExpense(sc);
                    break;
                case 2:
                    viewExpenses();
                    break;
                case 3:
                    showTotal();
                    break;
                case 4:
                    System.out.println("Exiting... Thank you!");
                    break;
                default:
                    System.out.println("Invalid choice! Try again.");
            }
        } while (choice != 4);

        sc.close();
    }

    private static void addExpense(Scanner sc) {
        System.out.print("Enter amount: ₹");
        double amount = sc.nextDouble();
        sc.nextLine();

        System.out.print("Enter category (Food, Travel, Bills, etc.): ");
        String category = sc.nextLine();

        System.out.print("Enter note: ");
        String note = sc.nextLine();

        expenses.add(new Expense(amount, category, note));
        System.out.println("✅ Expense added successfully!");
    }

    private static void viewExpenses() {
        if (expenses.isEmpty()) {
            System.out.println("No expenses recorded yet!");
            return;
        }
        System.out.println("\n--- Your Expenses ---");
        for (Expense e : expenses) {
            System.out.println(e);
        }
    }

    private static void showTotal() {
        double total = 0;
        for (Expense e : expenses) {
            total += e.getAmount();
        }
        System.out.println("💰 Total Expenses = ₹" + total);
    }
}
