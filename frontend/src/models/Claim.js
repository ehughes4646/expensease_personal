class Claim {
    constructor({
        category = "",
        justification = "",
        description = "",
        date = "",
        amount = "",
        vatAmount = "",
        location = "",
        status = "",
        receipt = ""
    }) {
        this.category = category;
        this.justification = justification;
        this.description = description;
        this.date = date;
        this.amount = amount;
        this.vatAmount = vatAmount;
        this.location = location;
        this.status = status;
        this.receipt = receipt;
    }
}

export default Claim;


