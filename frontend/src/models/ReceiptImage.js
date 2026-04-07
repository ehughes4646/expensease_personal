class ReceiptImage {
    constructor({
        imageID = "",
        filePath = "",
        uploadedAt = "",
        ocrExtractedText = "",
        ocrProcessed = ""
    }) {
        this.imageID = imageID;
        this.filePath = filePath;
        this.uploadedAt = uploadedAt;
        this.ocrExtractedText = ocrExtractedText;
        this.ocrProcessed = ocrProcessed;
    }
}



