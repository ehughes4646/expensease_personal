function EditOCRScreen({ go }) {
  return (
    <Wrap role="Employee" name="Alex Johnson" onNotif={() => go("notificationReceived")}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
        <Btn variant="ghost" onClick={() => go("uploadReceipt")}>← Back</Btn>
        <div style={{ fontSize: 18, fontWeight: 600 }}>Verify & Edit OCR Data</div>
      </div>
      <Card>
        <div style={{ fontSize: 12, color: palette.yellow, marginBottom: 16, padding: "8px 12px", background: palette.yellowSoft, borderRadius: 8 }}>
          ⚠️ Please verify the extracted data matches your receipt before submitting.
        </div>
        <Input label="Merchant Name" value="The Ivy, Canary Wharf" />
        <Input label="Date on Receipt" value="28/03/2026" type="date" />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <Input label="Total Amount (£)" value="87.50" />
          <Input label="VAT Amount (£)" value="14.58" />
        </div>
        <Input label="Category (OCR suggested)" value="Meals & Entertainment" />
        <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
          <Btn onClick={() => go("submitConfirm")}>Confirm & Continue →</Btn>
          <Btn variant="ghost" onClick={() => go("uploadReceipt")}>Re-upload</Btn>
        </div>
      </Card>
    </Wrap>
  );
}