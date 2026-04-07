import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useNavigate, useLocation } from "react-router-dom";
import React, { useState, useRef } from "react";
import palette from "../../theme/palette";
import Btn from "../Btn";
import Card from "../Card";
import Wrap from "../Wrap";
import SectionTitle from "../SectionTitle";

function SubmitConfirmScreen() {
  const navigate = useNavigate();

  const location = useLocation();
  const draft = location.state?.draft;
  
  return (
    <Wrap role="Employee" name="Alex Johnson" onNotif={() => navigate("Notifcations")}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
        <Btn 
          variant="ghost"
          onFileSelect={() => {}}
          onClicked={() => navigate("editOCR")}
        >
          ← Back
        </Btn>
        <div style={{ fontSize: 18, fontWeight: 600 }}>Review & Submit</div>
      </div>
      <Card style={{ marginBottom: 14 }}>
        <SectionTitle>Claim Summary</SectionTitle>

        // need to also add receiptImage.filePath
        
        {[["Claim ID", `${draft.id}`], ["Category", `${draft.category}`], ["Justification", `${draft.justification}`], ["Date", `${draft.expenseDate}`], ["Amount", `${draft.amount}`], ["VAT", `${draft.vatAmount}`], ["Location", `${draft.location}`], ["Receipt", "receipt_canary_wharf.jpg ✓"]].map(([k, v]) => (
          <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "7px 0", borderBottom: `1px solid ${palette.border}`, fontSize: 13 }}>
            <span style={{ color: palette.muted }}>{k}</span>
            <span style={{ fontWeight: 500 }}>{v}</span>
          </div>
        ))}
      </Card>
      <div style={{ fontSize: 12, color: palette.muted, marginBottom: 16 }}>Once submitted, the claim will be routed to your line manager for approval.</div>
      <div style={{ display: "flex", gap: 10 }}>
        <Btn 
          variant="success"
          onFileSelect={() => {}} 
          onClicked={() => navigate("modifyWithdraw")}
        >
          Submit Claim ✓
        </Btn>
        <Btn 
          variant="ghost"
          onFileSelect={() => {}}
          onClicked={() => navigate("createClaim")}
        >
          Edit Details
        </Btn>
        <Btn 
          variant="danger"
          onFileSelect={() => {}}
          onClicked={() => navigate("dashboard")}
        >
          Discard
        </Btn>
      </div>
    </Wrap>
  );
}