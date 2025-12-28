import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import {
  Box,
  Paper,
  TextField,
  Button,
  Typography,
  Alert,
  Snackbar,
  CircularProgress,
  Stack,
} from "@mui/material";
import { Save } from "@mui/icons-material";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { saveProfile, clearSaveSuccess } from "../store/slices/profileSlice";
import type { ProfileData } from "../store/slices/profileSlice";

const schema = yup.object({
  name: yup.string().required("Name is required"),
  phone: yup
    .string()
    .required("Phone is required")
    .matches(/^[0-9\s\-+()]+$/, "Invalid phone number format"),
  jobTitle: yup.string().required("Job title is required"),
  yearsOfExperience: yup
    .number()
    .required("Years of experience is required")
    .min(0, "Must be 0 or greater")
    .max(50, "Must be 50 or less"),
  address: yup.string().required("Address is required"),
  workingHours: yup.string().required("Working hours is required"),
});

const Profile: React.FC = () => {
  const dispatch = useAppDispatch();
  const {
    data: profileData,
    isSaving,
    error,
    saveSuccess,
  } = useAppSelector((state) => state.profile);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ProfileData>({
    resolver: yupResolver(schema),
    defaultValues: profileData || {
      name: "",
      phone: "",
      jobTitle: "",
      yearsOfExperience: 0,
      address: "",
      workingHours: "",
    },
  });

  useEffect(() => {
    if (profileData) {
      reset(profileData);
    }
  }, [profileData, reset]);

  // Clear success message when component mounts
  useEffect(() => {
    dispatch(clearSaveSuccess());
  }, [dispatch]);

  const onSubmit = async (data: ProfileData) => {
    dispatch(saveProfile(data));
  };

  const handleCloseSnackbar = () => {
    dispatch(clearSaveSuccess());
  };

  return (
    <Box>
      <Typography variant="h4" component="h1" gutterBottom>
        My Profile
      </Typography>

      <Paper sx={{ p: 4, mt: 3 }}>
        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
          <Stack spacing={3}>
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 3 }}>
              <Box sx={{ flex: "1 1 250px" }}>
                <TextField
                  {...register("name")}
                  fullWidth
                  label="Full Name"
                  error={!!errors.name}
                  helperText={errors.name?.message}
                  disabled={isSaving}
                />
              </Box>

              <Box sx={{ flex: "1 1 250px" }}>
                <TextField
                  {...register("phone")}
                  fullWidth
                  label="Phone Number"
                  error={!!errors.phone}
                  helperText={errors.phone?.message}
                  disabled={isSaving}
                />
              </Box>
            </Box>

            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 3 }}>
              <Box sx={{ flex: "1 1 250px" }}>
                <TextField
                  {...register("jobTitle")}
                  fullWidth
                  label="Job Title"
                  error={!!errors.jobTitle}
                  helperText={errors.jobTitle?.message}
                  disabled={isSaving}
                />
              </Box>

              <Box sx={{ flex: "1 1 250px" }}>
                <TextField
                  {...register("yearsOfExperience", { valueAsNumber: true })}
                  fullWidth
                  type="number"
                  label="Years of Experience"
                  error={!!errors.yearsOfExperience}
                  helperText={errors.yearsOfExperience?.message}
                  disabled={isSaving}
                />
              </Box>
            </Box>

            <TextField
              {...register("address")}
              fullWidth
              multiline
              rows={3}
              label="Address"
              error={!!errors.address}
              helperText={errors.address?.message}
              disabled={isSaving}
            />

            <TextField
              {...register("workingHours")}
              fullWidth
              label="Working Hours"
              placeholder="e.g., Monday - Friday, 9:00 AM - 5:00 PM"
              error={!!errors.workingHours}
              helperText={errors.workingHours?.message}
              disabled={isSaving}
            />

            <Box>
              <Button
                type="submit"
                variant="contained"
                size="large"
                startIcon={isSaving ? <CircularProgress size={20} /> : <Save />}
                disabled={isSaving}
              >
                {isSaving ? "Saving..." : "Save Profile"}
              </Button>
            </Box>
          </Stack>
        </Box>
      </Paper>

      <Snackbar
        open={saveSuccess}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity="success"
          sx={{ width: "100%" }}
        >
          Profile saved successfully!
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default Profile;
