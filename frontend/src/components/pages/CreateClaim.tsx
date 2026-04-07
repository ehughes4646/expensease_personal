import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Claim from "../../models/Claim";
import { ClaimStatus } from "../../models/ClaimStatus";
import Btn from "../Btn";
import Card from "../Card";
import Wrap from "../Wrap";
import Select from "../Select";
import Input from "../Input";
import palette from "../../theme/palette";


function CreateClaim() {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        category: "",
        justification: "",
        description: "",
        expenseDate: "",
        amount: "",
        VATamount: "",
        location: ""
    })

    const handleChange = (
      e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
      setForm({
        ...form,
        [e.currentTarget.name]: e.currentTarget.value,
      });
    };

    const calculateVAT = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.currentTarget.value;

        const VAT = Number(value) * 0.2;

        setForm({
            ...form,
            amount: value,
            VATamount: VAT.toFixed(2),
        });
    }; 

    function saveDraft() {
      const draft = new Claim({
        ...form,
        status: ClaimStatus.DRAFT,
        receipt: ""
      })

      return draft;
      
    }

  return (
    <Wrap role="Employee" name="Alex Johnson" onNotif={() => navigate("Notifcations")}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
        <Btn 
          variant="ghost"
          onFileSelect={() => {}} 
          onClicked={() => navigate("/dashboard")}>
            ← Back
        </Btn>
        <div style={{ fontSize: 18, fontWeight: 600 }}>New Expense Claim</div>
      </div>
      <Card>
        <Select 
            label="Category" 
            options={["Select category…", "Travel", "Accommodation", "Meals & Entertainment", "Office Supplies", "Client Events", "Other"]}
            value={form.category}
            onChanged={handleChange}
        />
        <Select 
            label="Justification" 
            options={["Select justification…", "Client Meeting", "Internal Meeting", "Training", "Site Visit", "Other"]}
            value={form.justification}
            onChanged={handleChange}
        />
        <Input 
            label="Description / Other details" 
            placeholder="e.g. Lunch with client at Canary Wharf" 
            value={form.description}
            onChanged={handleChange}

        />
        <Input 
            label="Expense Date" 
            type="date"
            value={form.expenseDate}
            onChanged={handleChange}
        />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <Input 
            label="Amount (£)" 
            placeholder="0.00"
            value={form.amount}
            onChanged={handleChange}
            />
          <Input 
            label="VAT / Tax Amount (£)" 
            placeholder="0.00"

            />
        </div>
        <Input 
            label="Location" 
            placeholder="e.g. London, UK"
            value={form.location}
            onChanged={handleChange}
        />
        <div style={{ marginTop: 4, padding: "10px 14px", background: palette.surface, borderRadius: 8, fontSize: 12, color: palette.yellow, border: `1px solid #42290633` }}>
          ⚠️ Date must not be in the future. Receipts required for claims over £25.
        </div>
        <div style={{ display: "flex", gap: 10, marginTop: 18 }}>
          <Btn 
            variant="ghost"
            onFileSelect={() => {}} 
            onClicked={() => {
              const draft = saveDraft();
              navigate("/dashboard", { state: { draft } });
            }}>
              Save Draft
          </Btn>
          <Btn
          onFileSelect={() => {}} 
          onClicked={() => {
            const draft = saveDraft();
            navigate("/attach-receipt", { state: { draft } });
          }}>
            Attach Receipt →
          </Btn>

          <Btn
            onFileSelect={() => {}} 
            variant="danger" 
            onClicked={() => navigate("/dashboard")}>
              Cancel
          </Btn>
        </div>
      </Card>
    </Wrap>
  );
}