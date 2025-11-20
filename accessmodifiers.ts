// access >> modify

class BankAccount {
   public readonly userId: number;
   public userName: string;
    // private userBalance: number;
    protected userBalance: number;

    constructor(userId: number, userName: string, userBalance: number){
        this.userId = userId;
        this.userName = userName;
        this.userBalance = userBalance;
    }

    // create method for balance add

   private addBalance(balance: number){
        this.userBalance = this.userBalance + balance;
    }
}

class StudentBankAccount extends BankAccount {
    test(){
        this.userBalance
    }
}

// create instance
const mezbaBhaiAccount = new BankAccount(111, 'Mezba', 20);

// mezbaBhaiAccount.userId = 222; // can not be changed for readonly property

// mezbaBhaiAccount.userBalance = 0;  // can not be access for private property

mezbaBhaiAccount.addBalance(100); // 120 tk balance wil be added properly 
mezbaBhaiAccount.addBalance(50); // 170 tk balance wil be added properly 

console.log(mezbaBhaiAccount);

