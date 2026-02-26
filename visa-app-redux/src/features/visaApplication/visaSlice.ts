 import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { VisaState, Applicant } from "./types";
const initialState: VisaState = {
  applicant: { firstName: "", lastName: "", email: "", passportNumber: "" },
  visaType: "",
  documents: [],
  submitted: false,
};

const visaSlice = createSlice({
  name: "visa",
  initialState,
  reducers: {
    setApplicant: (state, action: PayloadAction<Partial<Applicant>>) => {
      state.applicant = { ...state.applicant, ...action.payload };
    },
    setVisaType: (state, action: PayloadAction<string>) => {
      state.visaType = action.payload;
    },
    addDocument: (state, action: PayloadAction<string>) => {
      state.documents.push(action.payload);
    },
    submitApplication: (state) => {
      state.submitted = true;
    },
    resetApplication: () => initialState,
  },
});

export const {
  setApplicant,
  setVisaType,
  addDocument,
  submitApplication,
  resetApplication,
} = visaSlice.actions;
export default visaSlice.reducer;
