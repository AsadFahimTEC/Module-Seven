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

    // access private addBalance method
    callHiddenMethod(balance:number){
        this.addBalance(balance);
    }
}

class StudentBankAccount extends BankAccount {
    test(){
        this.userBalance
    }
}

// create instance
const mezbaBhaiAccount = new BankAccount(111, 'Mezba', 20);



mezbaBhaiAccount.addBalance(100); // can not access addBalance because it is private property

console.log(mezbaBhaiAccount);

