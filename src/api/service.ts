import { request } from "./axios-client";

export const login = async (phone: string) => {
  // Add country code (91 for India) if not already present
  const phoneWithCountryCode = phone.startsWith("91") ? phone : `91${phone}`;

  const response = await request({
    url: "/validate-num",
    method: "POST",
    data: {
      phone: phoneWithCountryCode,
    },
  });

  return response;
};

export const verifyOtp = async (data: { phone: string; otp: string }) => {
  // Add country code (91 for India) if not already present
  const phoneWithCountryCode = data.phone.startsWith("91")
    ? data.phone
    : `91${data.phone}`;

  const response = await request({
    url: "/verify-otp",
    method: "POST",
    data: {
      phone: phoneWithCountryCode,
      otp: data.otp,
    },
  });

  return response;
};

export const isUserAlreadyExists = async (phone: string) => {
  // Add country code (91 for India) if not already present
  const phoneWithCountryCode = phone.startsWith("91") ? phone : `91${phone}`;

  const response = await request({
    url: "/user",
    method: "GET",
    params: {
      phone: phoneWithCountryCode,
    },
  });

  return response;
};

export const fetchUserDetails = async (phone: string) => {
  // Add country code (91 for India) if not already present
  const phoneWithCountryCode = phone.startsWith("91") ? phone : `91${phone}`;

  const response = await request({
    url: "/fst-leap-user",
    method: "GET",
    params: {
      phone: phoneWithCountryCode,
    },
  });

  return response;
};

export const getResumeUploadS3Url = async () => {
  // Read phone number from localStorage
  const phone = localStorage.getItem("phone");

  if (!phone) {
    throw new Error("Phone number not found in localStorage");
  }

  // Add country code (91 for India) if not already present
  const phoneWithCountryCode = phone.startsWith("91") ? phone : `91${phone}`;

  const response = await request({
    url: "/get-s3-cv-upload-url",
    method: "GET",
    params: {
      phone: phoneWithCountryCode,
    },
  });

  return response;
};

export const getCvDownloadUrl = async () => {
  // Read phone number from localStorage
  const phone = localStorage.getItem("phone");

  if (!phone) {
    throw new Error("Phone number not found in localStorage");
  }

  // Add country code (91 for India) if not already present
  const phoneWithCountryCode = phone.startsWith("91") ? phone : `91${phone}`;

  const response = await request({
    url: "/get-s3-cv-download-url",
    method: "GET",
    params: {
      phone: phoneWithCountryCode,
    },
  });

  return response;
};

export const saveUserProfile = async (profileData: any) => {
  // Read phone number from localStorage
  const phone = localStorage.getItem("phone");

  if (!phone) {
    throw new Error("Phone number not found in localStorage");
  }

  // Add country code (91 for India) if not already present
  const phoneWithCountryCode = phone.startsWith("91") ? phone : `91${phone}`;

  const response = await request({
    url: "/nw-cand-reg",
    method: "POST",
    params: {
      phone: phoneWithCountryCode,
    },
    data: profileData,
  });

  return response;
};

export const updateUserProfile = async (profileData: any) => {
  // Read phone number from localStorage
  const phone = localStorage.getItem("phone");

  if (!phone) {
    throw new Error("Phone number not found in localStorage");
  }

  // Add country code (91 for India) if not already present
  const phoneWithCountryCode = phone.startsWith("91") ? phone : `91${phone}`;

  const response = await request({
    url: "/update-fst-leap-usr",
    method: "POST",
    params: {
      phone: phoneWithCountryCode,
    },
    data: profileData,
  });

  return response;
};
