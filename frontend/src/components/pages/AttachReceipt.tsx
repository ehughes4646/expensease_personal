import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useNavigate, useLocation } from "react-router-dom";
import React, { useState, useRef } from "react";
import palette from "../../theme/palette";
import Btn from "../Btn";
import Card from "../Card";
import Wrap from "../Wrap";
import SectionTitle from "../SectionTitle";
import Claim from "../../models/Claim";
import { ClaimStatus } from "../../models/ClaimStatus";

function UploadReceiptScreen() {
    const navigate = useNavigate();
    const [file, setFile] = useState<File | null>(null);

    const inputRef = useRef<HTMLInputElement>(null);

    const location = useLocation();
    const draft = location.state?.draft;

    const formatFileSize = (bytes : number) => {
        if (bytes < 1024) return bytes + " B";
        if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + " KB";
        return (bytes / (1024 * 1024)).toFixed(2) + " MB";
    };

  return (
    <Wrap role="Employee" name="Alex Johnson" onNotif={() => navigate("Notifications")}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
        <Btn 
          variant="ghost"
          onFileSelect={() => {}} 
          onClicked={() => navigate("/CreateClaim")}>
            ← Back
        </Btn>
        <div style={{ fontSize: 18, fontWeight: 600 }}>Upload Receipt</div>
      </div>
      <Card style={{ marginBottom: 16 }}>
        <SectionTitle>Upload File</SectionTitle>
        <div style={{ border: `2px dashed ${palette.border}`, borderRadius: 10, padding: "32px 20px", textAlign: "center", cursor: "pointer" }}>
          <div style={{ fontSize: 32, marginBottom: 8 }}>📎</div>
          <div style={{ fontSize: 14, color: palette.text }}>Drag & drop or 
            <span 
                style={{ color: palette.accent }}
                onClick={() => inputRef.current?.click()}
            >
                browse files
            </span>
            <input
                type="file"
                ref={inputRef}
                style={{ display: "none" }}
                onChange={(e) => console.log(e.currentTarget.files?.[0])}
            />
            </div>
          <div style={{ fontSize: 12, color: palette.muted, marginTop: 6 }}>PDF, JPEG, PNG · Max 10MB</div>
        </div>
        <div style={{ marginTop: 14, display: "flex", alignItems: "center", gap: 10, padding: "10px 14px", background: palette.surface, borderRadius: 8, border: `1px solid ${palette.border}` }}>
          <span>🖼</span>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13 }}>{file && <p>{file.name}</p>}</div>
            <div style={{ fontSize: 11, color: palette.muted }}>Size: {file ? formatFileSize(file.size) : ""}</div>
          </div>
            <Btn
                onFileSelect={setFile}
                onClicked={() => {
                    inputRef.current?.click();

                }}>
                    Upload
            </Btn>
            <input
                type="file"
                ref={inputRef}
                accept=".pdf,.jpef,.png"
                onChange={(e) => {
                    const file = e.currentTarget.files?.[0];
                }}
            />
        </div>
      </Card>
      <Card>
        <SectionTitle>OCR Processing</SectionTitle>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
          <div style={{ width: 10, height: 10, background: palette.green, borderRadius: 99 }} />
          <span style={{ fontSize: 13, color: palette.green }}>OCR extraction complete</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {[["Merchant", "The Ivy, Canary Wharf"], ["Date", "28/03/2026"], ["Total", "£87.50"], ["VAT", "£14.58"]].map(([k, v]) => (
            <div key={k} style={{ background: palette.surface, borderRadius: 8, padding: "10px 14px" }}>
              <div style={{ fontSize: 11, color: palette.muted }}>{k}</div>
              <div style={{ fontSize: 14, fontWeight: 500, marginTop: 3 }}>{v}</div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 12, fontSize: 12, color: palette.yellow }}>⚠️ Fields highlighted for manual verification before submission.</div>
        <div style={{ display: "flex", gap: 10, marginTop: 18 }}>
          <Btn 
            onFileSelect={() => {}} 
            onClicked={() => navigate("/editOCR")}>
              Edit OCR Data →
          </Btn>
          <Btn 
            variant="ghost"
            onFileSelect={() => {}} 
            onClicked={() => navigate("/SubmitConfirm", { state: { draft } })}>
              Skip → Submit
          </Btn>
        </div>
      </Card>
    </Wrap>
  );
}