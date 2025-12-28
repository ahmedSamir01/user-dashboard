import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

export interface ProfileData {
  name: string;
  phone: string;
  jobTitle: string;
  yearsOfExperience: number;
  address: string;
  workingHours: string;
}

interface ProfileState {
  data: ProfileData | null;
  isLoading: boolean;
  error: string | null;
  isSaving: boolean;
  saveSuccess: boolean;
}

const initialState: ProfileState = {
  data: null,
  isLoading: false,
  error: null,
  isSaving: false,
  saveSuccess: false,
};

// Mock save profile function
const mockSaveProfileApi = async (profileData: ProfileData): Promise<ProfileData> => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1500));
  return profileData;
};

export const saveProfile = createAsyncThunk(
  'profile/save',
  async (profileData: ProfileData, { rejectWithValue }) => {
    try {
      const response = await mockSaveProfileApi(profileData);
      return response;
    } catch (error) {
      return rejectWithValue((error as Error).message);
    }
  }
);

const profileSlice = createSlice({
  name: 'profile',
  initialState,
  reducers: {
    setProfile: (state, action: PayloadAction<ProfileData>) => {
      state.data = action.payload;
    },
    clearSaveSuccess: (state) => {
      state.saveSuccess = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(saveProfile.pending, (state) => {
        state.isSaving = true;
        state.error = null;
        state.saveSuccess = false;
      })
      .addCase(saveProfile.fulfilled, (state, action: PayloadAction<ProfileData>) => {
        state.isSaving = false;
        state.data = action.payload;
        state.saveSuccess = true;
        state.error = null;
      })
      .addCase(saveProfile.rejected, (state, action) => {
        state.isSaving = false;
        state.error = action.payload as string;
        state.saveSuccess = false;
      });
  },
});

export const { setProfile, clearSaveSuccess } = profileSlice.actions;
export default profileSlice.reducer;

