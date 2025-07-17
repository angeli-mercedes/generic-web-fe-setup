import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface SampleState {
  isLoading: boolean;
}

const initialState: SampleState = {
  isLoading: false,
};

const sampleSlice = createSlice({
  name: "sample",
  initialState,
  reducers: {
    setLoading: (state: SampleState, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
  },
});

export const { setLoading } = sampleSlice.actions;

export default sampleSlice.reducer;
