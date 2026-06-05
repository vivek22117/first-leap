import React, { useState } from "react";
import { motion } from "framer-motion";
import { Pencil, Upload, Play, Pause, X, Eye } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  getResumeUploadS3Url,
  getCvDownloadUrl,
  saveUserProfile,
  updateUserProfile,
} from "@/api/service";

const ProfilePage = () => {
  // Load user data from localStorage or use default values
  const getInitialUserData = () => {
    const storedProfile = localStorage.getItem("userProfile");
    const phone = localStorage.getItem("phone") || "919730436367";

    if (storedProfile) {
      const profile = JSON.parse(storedProfile);
      return {
        name: profile.name || "User Name",
        "profile-pic":
          profile["profile-pic"] ||
          `https://api.dicebear.com/7.x/avataaars/svg?seed=${profile.name || "user"}`,
        gender: profile.gender || "Male",
        dob: profile.dob || "1999-05-15",
        education: {
          qualification: profile.education?.qualification || "Graduate",
          stream: profile.education?.stream || "Computer Science",
          university: profile.education?.university || "University",
          graduationYear: profile.education?.graduationYear || "2023",
        },
        jobLocations: profile.jobLocations || profile.locations || [],
        email: profile.email || "user@example.com",
        phone: phone, // Already includes country code from localStorage
        resume: profile.resume || null,
        jobPreferences: profile.jobPreferences || [],
        languages: profile.languages || ["English"],
        skills: profile.skills || [],
        currentCity: profile.currentCity || "Bangalore",
        "video-intr": profile["video-intr"] || profile.videoIntro || null,
        certifications: profile.certifications || [],
        links: profile.links || {
          github: "",
          linkedIn: "",
          other: "",
        },
      };
    }

    // Default data if no stored profile
    return {
      name: "Rahul Sharma",
      "profile-pic": "https://api.dicebear.com/7.x/avataaars/svg?seed=rahul",
      gender: "Male",
      dob: "1999-05-15",
      education: {
        qualification: "B.Tech",
        stream: "Computer Science",
        university: "VIT University",
        graduationYear: "2023",
      },
      jobLocations: ["Bangalore", "Mumbai", "Delhi"],
      email: "rahul.sharma@example.com",
      phone: phone, // Already includes country code from localStorage
      resume: null,
      jobPreferences: [
        "Software Developer",
        "Frontend Engineer",
        "Full Stack Developer",
      ],
      languages: ["English", "Hindi", "Kannada"],
      skills: [
        "JavaScript",
        "React",
        "Node.js",
        "TypeScript",
        "HTML/CSS",
        "Git",
      ],
      currentCity: "Bangalore",
      "video-intr": "/placeholder-video.mp4",
      certifications: [
        {
          title: "AWS Certified Developer",
          authority: "Amazon Web Services",
          year: "2023",
        },
        { title: "React Fundamentals", authority: "Meta", year: "2022" },
      ],
      links: {
        github: "",
        linkedIn: "",
        other: "",
      },
    };
  };

  // State for user data
  const [userData, setUserData] = useState(getInitialUserData());

  // State for edit dialogs
  const [editDialogs, setEditDialogs] = useState({
    basicInfo: false,
    skills: false,
    education: false,
    certifications: false,
    languages: false,
    jobPreferences: false,
    jobLocations: false,
  });

  // State for video player
  const [isPlaying, setIsPlaying] = useState(false);

  // State for PDF viewer
  const [pdfViewerOpen, setPdfViewerOpen] = useState(false);
  const [pdfUrl, setPdfUrl] = useState("");

  // State for loading
  const [isUploading, setIsUploading] = useState(false);

  // State for new certification form
  const [newCertification, setNewCertification] = useState({
    title: "",
    authority: "",
    year: "",
  });

  // Available cities for selection
  const availableCities = [
    "Mumbai",
    "Delhi",
    "Bangalore",
    "Hyderabad",
    "Chennai",
    "Kolkata",
    "Pune",
    "Ahmedabad",
    "Jaipur",
    "Surat",
    "Lucknow",
    "Kanpur",
    "Nagpur",
    "Indore",
    "Thane",
    "Bhopal",
    "Visakhapatnam",
    "Pimpri-Chinchwad",
    "Patna",
    "Vadodara",
    "Ghaziabad",
    "Ludhiana",
    "Agra",
    "Nashik",
    "Faridabad",
    "Meerut",
    "Rajkot",
    "Kalyan-Dombivli",
    "Vasai-Virar",
    "Varanasi",
    "Srinagar",
    "Aurangabad",
    "Dhanbad",
    "Amritsar",
    "Navi Mumbai",
    "Allahabad",
    "Ranchi",
    "Howrah",
    "Coimbatore",
    "Jabalpur",
    "Gwalior",
    "Vijayawada",
    "Jodhpur",
    "Madurai",
    "Raipur",
    "Kota",
    "Guwahati",
    "Chandigarh",
    "Solapur",
    "Hubli-Dharwad",
  ];

  // Available languages for selection
  const availableLanguages = [
    "English",
    "Hindi",
    "Bengali",
    "Telugu",
    "Marathi",
    "Tamil",
    "Gujarati",
    "Urdu",
    "Kannada",
    "Odia",
    "Malayalam",
    "Punjabi",
    "Assamese",
    "Maithili",
    "Sanskrit",
    "Spanish",
    "French",
    "German",
    "Chinese (Mandarin)",
    "Japanese",
    "Korean",
    "Arabic",
    "Russian",
    "Portuguese",
    "Italian",
    "Dutch",
    "Swedish",
    "Norwegian",
    "Danish",
  ];

  // State for new language
  const [newLanguage, setNewLanguage] = useState("");

  // State for new skill
  const [newSkill, setNewSkill] = useState("");

  // State for new job preference
  const [newJobPreference, setNewJobPreference] = useState("");

  // State for new job location
  const [newJobLocation, setNewJobLocation] = useState("");

  // Handle opening edit dialogs
  const openEditDialog = (dialog) => {
    setEditDialogs({ ...editDialogs, [dialog]: true });
  };

  // Handle closing edit dialogs
  const closeEditDialog = async (dialog) => {
    setEditDialogs({ ...editDialogs, [dialog]: false });
    // Save updated user data to localStorage
    localStorage.setItem("userProfile", JSON.stringify(userData));

    // Update profile on backend
    try {
      await updateUserProfile(userData);
      console.log("Profile updated successfully");
    } catch (error) {
      console.error("Failed to update profile on backend:", error);
    }
  };

  // Handle resume upload
  const handleResumeUpload = async (file) => {
    if (file && file.type === "application/pdf") {
      setIsUploading(true);
      try {
        // Get S3 presigned URL
        const response = await getResumeUploadS3Url();
        const { uploadUrl, fileUrl } = response.data;

        // Upload file to S3
        const uploadResponse = await fetch(uploadUrl, {
          method: "PUT",
          body: file,
          headers: {
            "Content-Type": "application/pdf",
          },
        });

        if (uploadResponse.ok) {
          // Update user data with the file URL
          const updatedUserData = { ...userData, resume: fileUrl };
          setUserData(updatedUserData);
          localStorage.setItem("userProfile", JSON.stringify(updatedUserData));

          // Update profile on backend
          await updateUserProfile(updatedUserData);
          console.log("Resume uploaded and profile updated successfully");
        } else {
          throw new Error("Failed to upload file");
        }
      } catch (error) {
        console.error("Error uploading resume:", error);
        alert("Failed to upload resume. Please try again.");
      } finally {
        setIsUploading(false);
      }
    }
  };

  // Handle resume view
  const handleResumeView = async () => {
    try {
      const response = await getCvDownloadUrl();
      // The API returns the presigned URL directly as a string
      const presignedUrl = response.data || response;
      
      // Use the presigned URL directly in the PDF viewer
      setPdfUrl(presignedUrl);
      setPdfViewerOpen(true);
    } catch (error) {
      console.error("Error fetching resume:", error);
      alert("Failed to load resume. Please try again.");
    }
  };

  // Handle adding a new certification
  const addCertification = () => {
    if (
      newCertification.title &&
      newCertification.authority &&
      newCertification.year
    ) {
      setUserData({
        ...userData,
        certifications: [...userData.certifications, newCertification],
      });
      setNewCertification({ title: "", authority: "", year: "" });
    }
  };

  // Format date of birth
  const formatDateOfBirth = (dateString) => {
    const date = new Date(dateString);
    const day = date.getDate();
    const month = date.toLocaleString("default", { month: "long" });
    const year = date.getFullYear();

    const getDayWithSuffix = (day) => {
      if (day > 3 && day < 21) return day + "th";
      switch (day % 10) {
        case 1:
          return day + "st";
        case 2:
          return day + "nd";
        case 3:
          return day + "rd";
        default:
          return day + "th";
      }
    };

    return `${getDayWithSuffix(day)} ${month} ${year}`;
  };

  // Handle removing a certification
  const removeCertification = (index) => {
    const updatedCertifications = [...userData.certifications];
    updatedCertifications.splice(index, 1);
    setUserData({ ...userData, certifications: updatedCertifications });
  };

  // Handle adding a new language
  const addLanguage = () => {
    if (newLanguage && !userData.languages.includes(newLanguage)) {
      setUserData({
        ...userData,
        languages: [...userData.languages, newLanguage],
      });
      setNewLanguage("");
    }
  };

  // Handle removing a language
  const removeLanguage = (language) => {
    setUserData({
      ...userData,
      languages: userData.languages.filter((lang) => lang !== language),
    });
  };

  // Handle adding a new skill
  const addSkill = () => {
    if (newSkill && !userData.skills.includes(newSkill)) {
      setUserData({
        ...userData,
        skills: [...userData.skills, newSkill],
      });
      setNewSkill("");
    }
  };

  // Handle removing a skill
  const removeSkill = (skill) => {
    setUserData({
      ...userData,
      skills: userData.skills.filter((s) => s !== skill),
    });
  };

  // Handle adding a new job preference
  const addJobPreference = () => {
    if (
      newJobPreference &&
      !userData.jobPreferences.includes(newJobPreference)
    ) {
      setUserData({
        ...userData,
        jobPreferences: [...userData.jobPreferences, newJobPreference],
      });
      setNewJobPreference("");
    }
  };

  // Handle removing a job preference
  const removeJobPreference = (preference) => {
    setUserData({
      ...userData,
      jobPreferences: userData.jobPreferences.filter((p) => p !== preference),
    });
  };

  // Handle adding a new job location
  const addJobLocation = () => {
    if (newJobLocation && !userData.jobLocations.includes(newJobLocation)) {
      setUserData({
        ...userData,
        jobLocations: [...userData.jobLocations, newJobLocation],
      });
      setNewJobLocation("");
    }
  };

  // Handle removing a job location
  const removeJobLocation = (location) => {
    setUserData({
      ...userData,
      jobLocations: userData.jobLocations.filter((l) => l !== location),
    });
  };

  // Toggle video playback
  const toggleVideoPlayback = () => {
    setIsPlaying(!isPlaying);
    // In a real app, you would control the video element here
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-[#007BFF]">FirstLeap</h1>
            <nav className="flex items-center space-x-4">
              <Button variant="ghost">Dashboard</Button>
              <Button variant="ghost">Jobs</Button>
              <Button variant="ghost">Messages</Button>
              <Button variant="ghost">Settings</Button>
              <Button 
                variant="outline"
                className="border-red-500 text-red-600 hover:bg-red-50"
                onClick={() => {
                  // Clear all localStorage data
                  localStorage.clear();
                  // Reload to landing page
                  window.location.href = "/";
                }}
              >
                Logout
              </Button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">My Profile</h1>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Left Column */}
          <div className="w-full lg:w-1/3 space-y-4">
            {/* Profile Header */}
            <Card>
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center">
                  <Avatar className="h-24 w-24 mb-4">
                    <AvatarImage
                      src={
                        userData["profile-pic"] ||
                        `https://api.dicebear.com/7.x/avataaars/svg?seed=${userData.name}`
                      }
                      alt={userData.name}
                    />
                    <AvatarFallback>
                      {userData.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <h2 className="text-2xl font-bold">{userData.name}</h2>
                  <p className="text-gray-600 font-medium">
                    {userData.currentCity}
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    className="mt-4"
                    onClick={() => openEditDialog("basicInfo")}
                  >
                    Edit Profile
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Basic Information */}
            <Card>
              <CardHeader className="pb-2">
                <div className="flex justify-between items-center">
                  <CardTitle>Basic Information</CardTitle>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => openEditDialog("basicInfo")}
                  >
                    <Pencil className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Email:</span>
                    <span>{userData.email}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Date of Birth:</span>
                    <span>{formatDateOfBirth(userData.dob)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Gender:</span>
                    <span>{userData.gender}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Intro Video */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle>Video Introduction</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="relative aspect-video bg-gray-200 rounded-md overflow-hidden">
                  {/* Video thumbnail placeholder */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Button
                      variant="outline"
                      size="icon"
                      className="rounded-full bg-white/80 hover:bg-white"
                      onClick={toggleVideoPlayback}
                    >
                      {isPlaying ? (
                        <Pause className="h-6 w-6" />
                      ) : (
                        <Play className="h-6 w-6" />
                      )}
                    </Button>
                  </div>
                </div>
                <div className="mt-4 flex justify-between">
                  <span className="text-sm text-gray-500">
                    30-second introduction
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      // In a real app, this would open video recording interface
                      setUserData({
                        ...userData,
                        videoIntro: "https://example.com/new-video.mp4",
                      });
                    }}
                  >
                    Re-record
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column */}
          <div className="w-full lg:w-2/3 space-y-4">
            {/* Skills Section */}
            <Card>
              <CardHeader className="pb-2">
                <div className="flex justify-between items-center">
                  <CardTitle>Technical Skills</CardTitle>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => openEditDialog("skills")}
                  >
                    <Pencil className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {userData.skills.map((skill, index) => (
                    <Badge key={index} variant="secondary">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Education Section */}
            <Card>
              <CardHeader className="pb-2">
                <div className="flex justify-between items-center">
                  <CardTitle>Education Details</CardTitle>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => openEditDialog("education")}
                  >
                    <Pencil className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap items-center gap-2 text-sm">
                  <span className="font-semibold">
                    {userData.education.qualification} in{" "}
                    {userData.education.stream}
                  </span>
                  <span className="text-gray-500">•</span>
                  <span className="text-gray-600">
                    {userData.education.university}
                  </span>
                  <span className="text-gray-500">•</span>
                  <span className="text-gray-600">
                    Graduated: {userData.education.graduationYear}
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* Certifications Section */}
            <Card>
              <CardHeader className="pb-2">
                <div className="flex justify-between items-center">
                  <CardTitle>Certifications</CardTitle>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => openEditDialog("certifications")}
                  >
                    <Pencil className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {userData.certifications.length > 0 ? (
                  <div className="space-y-3">
                    {userData.certifications.map((cert, index) => (
                      <div
                        key={index}
                        className="flex flex-wrap items-center gap-2 text-sm border-b pb-2 last:border-b-0 last:pb-0"
                      >
                        <span className="font-semibold">{cert.title}</span>
                        <span className="text-gray-500">•</span>
                        <span className="text-gray-600">{cert.authority}</span>
                        <span className="text-gray-500">•</span>
                        <span className="text-gray-600">
                          {cert.year || new Date(cert.date).getFullYear()}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500">No certifications added yet.</p>
                )}
              </CardContent>
            </Card>

            {/* Languages Section */}
            <Card>
              <CardHeader className="pb-2">
                <div className="flex justify-between items-center">
                  <CardTitle>Spoken Languages</CardTitle>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => openEditDialog("languages")}
                  >
                    <Pencil className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {userData.languages.map((language, index) => (
                    <Badge key={index} variant="secondary">
                      {language}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Resume Section */}
            <Card>
              <CardHeader className="pb-2">
                <div className="flex justify-between items-center">
                  <CardTitle>Resume</CardTitle>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      const input = document.createElement("input");
                      input.type = "file";
                      input.accept = "application/pdf";
                      input.onchange = (e) => {
                        const file = (e.target as HTMLInputElement).files?.[0];
                        if (file) {
                          setUserData({ ...userData, resume: file });
                        }
                      };
                      input.click();
                    }}
                  >
                    <Pencil className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {userData.resume ? (
                  <div className="flex items-center justify-between p-4 border rounded-md">
                    <div className="flex items-center">
                      <div className="bg-blue-100 p-2 rounded-md mr-3">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-6 w-6 text-blue-600"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                          />
                        </svg>
                      </div>
                      <div>
                        <p className="font-medium">
                          {typeof userData.resume === "string"
                            ? "Resume.pdf"
                            : userData.resume.name}
                        </p>
                        <p className="text-sm text-gray-500">
                          {typeof userData.resume === "string"
                            ? "PDF Document"
                            : `${Math.round(userData.resume.size / 1024)} KB`}
                        </p>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleResumeView}
                        disabled={isUploading}
                      >
                        <Eye className="h-4 w-4 mr-1" />
                        View
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          const input = document.createElement("input");
                          input.type = "file";
                          input.accept = "application/pdf";
                          input.onchange = (e) => {
                            const file = (e.target as HTMLInputElement)
                              .files?.[0];
                            if (file) {
                              handleResumeUpload(file);
                            }
                          };
                          input.click();
                        }}
                        disabled={isUploading}
                      >
                        {isUploading ? "Uploading..." : "Replace"}
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="text-center p-8 border-2 border-dashed rounded-md">
                    <Upload className="h-10 w-10 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium mb-2">
                      Upload your resume
                    </h3>
                    <p className="text-gray-500 mb-4">
                      PDF format only, max 2MB
                    </p>
                    <div>
                      <input
                        type="file"
                        id="resume-upload"
                        accept="application/pdf"
                        className="hidden"
                        onChange={handleResumeUpload}
                      />
                      <Button
                        variant="default"
                        onClick={() => {
                          const input = document.createElement("input");
                          input.type = "file";
                          input.accept = "application/pdf";
                          input.onchange = (e) => {
                            const file = (e.target as HTMLInputElement)
                              .files?.[0];
                            if (file) {
                              handleResumeUpload(file);
                            }
                          };
                          input.click();
                        }}
                        disabled={isUploading}
                      >
                        {isUploading ? "Uploading..." : "Upload Resume"}
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Job Preferences Section */}
            <Card>
              <CardHeader className="pb-2">
                <div className="flex justify-between items-center">
                  <CardTitle>Preferred Job Profiles</CardTitle>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => openEditDialog("jobPreferences")}
                  >
                    <Pencil className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {userData.jobPreferences.map((preference, index) => (
                    <Badge key={index} variant="secondary">
                      {preference}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Job Locations Section */}
            <Card>
              <CardHeader className="pb-2">
                <div className="flex justify-between items-center">
                  <CardTitle>Preferred Job Locations</CardTitle>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => openEditDialog("jobLocations")}
                  >
                    <Pencil className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {userData.jobLocations.map((location, index) => (
                    <Badge key={index} variant="secondary">
                      {location}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      {/* Edit Dialogs */}
      {/* Basic Info Edit Dialog */}
      <Dialog
        open={editDialogs.basicInfo}
        onOpenChange={(open) =>
          setEditDialogs({ ...editDialogs, basicInfo: open })
        }
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Basic Information</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="edit-name">Full Name</Label>
              <Input
                id="edit-name"
                value={userData.name}
                onChange={(e) =>
                  setUserData({ ...userData, name: e.target.value })
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-current-city">Current City</Label>
              <Select
                value={userData.currentCity}
                onValueChange={(value) =>
                  setUserData({ ...userData, currentCity: value })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select your current city" />
                </SelectTrigger>
                <SelectContent className="max-h-60">
                  {availableCities.map((city) => (
                    <SelectItem key={city} value={city}>
                      {city}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-email">Email</Label>
              <Input
                id="edit-email"
                type="email"
                value={userData.email}
                onChange={(e) =>
                  setUserData({ ...userData, email: e.target.value })
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-dob">Date of Birth</Label>
              <Input
                id="edit-dob"
                type="date"
                value={userData.dob}
                onChange={(e) =>
                  setUserData({ ...userData, dob: e.target.value })
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-gender">Gender</Label>
              <Select
                value={userData.gender}
                onValueChange={(value) =>
                  setUserData({ ...userData, gender: value })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select gender" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Male">Male</SelectItem>
                  <SelectItem value="Female">Female</SelectItem>
                  <SelectItem value="Prefer not to say">
                    Prefer not to say
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => closeEditDialog("basicInfo")}
            >
              Cancel
            </Button>
            <Button onClick={() => closeEditDialog("basicInfo")}>
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Skills Edit Dialog */}
      <Dialog
        open={editDialogs.skills}
        onOpenChange={(open) =>
          setEditDialogs({ ...editDialogs, skills: open })
        }
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Skills</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="flex flex-wrap gap-2 mb-4">
              {userData.skills.map((skill, index) => (
                <Badge key={index} variant="secondary">
                  {skill}
                  <button
                    className="ml-1 text-gray-500 hover:text-gray-700"
                    onClick={() => removeSkill(skill)}
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
            </div>
            <div className="flex space-x-2">
              <Input
                placeholder="Add a new skill"
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
              />
              <Button onClick={addSkill}>Add</Button>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => closeEditDialog("skills")}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Education Edit Dialog */}
      <Dialog
        open={editDialogs.education}
        onOpenChange={(open) =>
          setEditDialogs({ ...editDialogs, education: open })
        }
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Education</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="edit-qualification">Highest Qualification</Label>
              <Select
                value={userData.education.qualification}
                onValueChange={(value) =>
                  setUserData({
                    ...userData,
                    education: { ...userData.education, qualification: value },
                  })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select qualification" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="B.Tech">B.Tech</SelectItem>
                  <SelectItem value="B.E.">B.E.</SelectItem>
                  <SelectItem value="M.Tech">M.Tech</SelectItem>
                  <SelectItem value="M.E.">M.E.</SelectItem>
                  <SelectItem value="MCA">MCA</SelectItem>
                  <SelectItem value="BCA">BCA</SelectItem>
                  <SelectItem value="BSc IT">BSc IT</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-stream">Stream/Branch</Label>
              <Input
                id="edit-stream"
                value={userData.education.stream}
                onChange={(e) =>
                  setUserData({
                    ...userData,
                    education: {
                      ...userData.education,
                      stream: e.target.value,
                    },
                  })
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-university">University/College</Label>
              <Input
                id="edit-university"
                value={userData.education.university}
                onChange={(e) =>
                  setUserData({
                    ...userData,
                    education: {
                      ...userData.education,
                      university: e.target.value,
                    },
                  })
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-graduation-year">Year of Graduation</Label>
              <Input
                id="edit-graduation-year"
                value={userData.education.graduationYear}
                onChange={(e) =>
                  setUserData({
                    ...userData,
                    education: {
                      ...userData.education,
                      graduationYear: e.target.value,
                    },
                  })
                }
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => closeEditDialog("education")}
            >
              Cancel
            </Button>
            <Button onClick={() => closeEditDialog("education")}>
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Certifications Edit Dialog */}
      <Dialog
        open={editDialogs.certifications}
        onOpenChange={(open) =>
          setEditDialogs({ ...editDialogs, certifications: open })
        }
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Certifications</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-4 mb-6">
              {userData.certifications.map((cert, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center border-b pb-2"
                >
                  <div>
                    <p className="font-medium">{cert.title}</p>
                    <p className="text-sm text-gray-500">
                      {cert.authority} •{" "}
                      {cert.year || new Date(cert.date).getFullYear()}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeCertification(index)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
            <div className="space-y-3 border-t pt-4">
              <h3 className="font-medium">Add New Certification</h3>
              <div className="space-y-2">
                <Label htmlFor="cert-title">Title</Label>
                <Input
                  id="cert-title"
                  value={newCertification.title}
                  onChange={(e) =>
                    setNewCertification({
                      ...newCertification,
                      title: e.target.value,
                    })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cert-authority">Issuing Authority</Label>
                <Input
                  id="cert-authority"
                  value={newCertification.authority}
                  onChange={(e) =>
                    setNewCertification({
                      ...newCertification,
                      authority: e.target.value,
                    })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cert-year">Year</Label>
                <Input
                  id="cert-year"
                  type="number"
                  min="1990"
                  max={new Date().getFullYear()}
                  placeholder="e.g., 2023"
                  value={newCertification.year}
                  onChange={(e) =>
                    setNewCertification({
                      ...newCertification,
                      year: e.target.value,
                    })
                  }
                />
              </div>
              <Button onClick={addCertification}>Add Certification</Button>
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => closeEditDialog("certifications")}
            >
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Languages Edit Dialog */}
      <Dialog
        open={editDialogs.languages}
        onOpenChange={(open) =>
          setEditDialogs({ ...editDialogs, languages: open })
        }
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Languages</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="flex flex-wrap gap-2 mb-4">
              {userData.languages.map((language, index) => (
                <Badge key={index} variant="secondary">
                  {language}
                  <button
                    className="ml-1 text-gray-500 hover:text-gray-700"
                    onClick={() => removeLanguage(language)}
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
            </div>
            <div className="flex space-x-2">
              <Select
                value={newLanguage}
                onValueChange={(value) => setNewLanguage(value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select a language" />
                </SelectTrigger>
                <SelectContent className="max-h-60">
                  {availableLanguages
                    .filter((lang) => !userData.languages.includes(lang))
                    .map((language) => (
                      <SelectItem key={language} value={language}>
                        {language}
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>
              <Button onClick={addLanguage} disabled={!newLanguage}>
                Add
              </Button>
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => closeEditDialog("languages")}
            >
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Job Preferences Edit Dialog */}
      <Dialog
        open={editDialogs.jobPreferences}
        onOpenChange={(open) =>
          setEditDialogs({ ...editDialogs, jobPreferences: open })
        }
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Job Preferences</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="flex flex-wrap gap-2 mb-4">
              {userData.jobPreferences.map((preference, index) => (
                <Badge key={index} variant="secondary">
                  {preference}
                  <button
                    className="ml-1 text-gray-500 hover:text-gray-700"
                    onClick={() => removeJobPreference(preference)}
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
            </div>
            <div className="flex space-x-2">
              <Input
                placeholder="Add a new job preference"
                value={newJobPreference}
                onChange={(e) => setNewJobPreference(e.target.value)}
              />
              <Button onClick={addJobPreference}>Add</Button>
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => closeEditDialog("jobPreferences")}
            >
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Job Locations Edit Dialog */}
      <Dialog
        open={editDialogs.jobLocations}
        onOpenChange={(open) =>
          setEditDialogs({ ...editDialogs, jobLocations: open })
        }
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Job Locations</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="flex flex-wrap gap-2 mb-4">
              {userData.jobLocations.map((location, index) => (
                <Badge key={index} variant="secondary">
                  {location}
                  <button
                    className="ml-1 text-gray-500 hover:text-gray-700"
                    onClick={() => removeJobLocation(location)}
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
            </div>
            <div className="flex space-x-2">
              <Select
                value={newJobLocation}
                onValueChange={(value) => setNewJobLocation(value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select a location" />
                </SelectTrigger>
                <SelectContent className="max-h-60">
                  {availableCities
                    .filter((city) => !userData.jobLocations.includes(city))
                    .map((city) => (
                      <SelectItem key={city} value={city}>
                        {city}
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>
              <Button onClick={addJobLocation} disabled={!newJobLocation}>
                Add
              </Button>
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => closeEditDialog("jobLocations")}
            >
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* PDF Viewer Dialog */}
      <Dialog open={pdfViewerOpen} onOpenChange={setPdfViewerOpen}>
        <DialogContent className="max-w-6xl w-[95vw] h-[90vh] p-0 flex flex-col">
          <DialogHeader className="px-6 py-4 border-b">
            <DialogTitle>Resume Preview</DialogTitle>
          </DialogHeader>
          <div className="flex-1 overflow-hidden p-0">
            {pdfUrl && (
              <iframe
                src={pdfUrl}
                className="w-full h-full border-0"
                title="Resume Preview"
                style={{ minHeight: 'calc(90vh - 120px)' }}
              />
            )}
          </div>
          <DialogFooter className="px-6 py-4 border-t">
            <Button
              variant="outline"
              onClick={() => {
                setPdfViewerOpen(false);
                setPdfUrl("");
              }}
            >
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ProfilePage;