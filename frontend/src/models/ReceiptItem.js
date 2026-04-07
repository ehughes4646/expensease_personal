class ReceiptItem {
    constructor({
        itemId = "",
        description = "",
        unitPrice = "",
        itemCount = "",
        itemTotal = "",
        vatAmount = ""
    }) {
        this.itemId = itemId,
        this.description = description,
        this.unitPrice = unitPrice,
        this.itemCount = itemCount,
        this.itemTotal = itemTotal,
        this.vatAmount = vatAmount
    }
}


