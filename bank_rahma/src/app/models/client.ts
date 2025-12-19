export class Client {
    public account_num?: number; // Make account_num optional
    public account_password: number;
    public first_name: string;
    public last_name: string;
    public numtel: number;
    public account_balance: number;
    public cvv: number;
    public date_ajout?: Date;
    public last_transaction?: Date;
    public expire?: Date;
     public date_valid?: Date;  
    public mail?: string;

    constructor(account_password: number, first_name: string, account_balance: number, cvv: number, date_ajout: Date, last_transaction: Date, expire: Date, date_valid: Date, last_name: string, numtel: number, mail: string) {
        this.account_password = account_password;
        this.first_name = first_name;
        this.account_balance = account_balance;
        this.cvv = cvv;
        this.date_ajout = date_ajout;
        this.last_transaction = last_transaction;
        this.expire = expire;
        this.date_valid = date_valid;
        this.last_name = last_name;
        this.numtel = numtel;
        this.mail = mail;
    }
}
