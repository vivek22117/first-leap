import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Checkbox } from "@/components/ui/checkbox";
import { format } from "date-fns";
import {
  CalendarIcon,
  CheckIcon,
  ChevronLeft,
  ChevronRight,
  Video,
  Upload,
  FileText,
  ChevronDown,
  Loader2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { getResumeUploadS3Url, saveUserProfile } from "@/api/service";
import { useNavigate } from "react-router-dom";

interface OnboardingFlowProps {
  onComplete?: () => void;
}

// Helper function to get days in a month
const getDaysInMonth = (month: number, year: number): number => {
  return new Date(year, month, 0).getDate();
};

const OnboardingFlow: React.FC<OnboardingFlowProps> = ({
  onComplete = () => {},
}) => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    // Education Details
    qualification: "",
    graduationYear: "",

    // Personal Details
    fullName: "",
    currentCity: "",
    dateOfBirth: new Date(),
    birthYear: "",
    birthMonth: "",
    birthDay: "",
    gender: "",
    email: "",

    // Job Preferences
    locations: [] as string[],
    jobProfiles: [] as string[],

    // Skills
    skills: [] as string[],

    // Video Introduction
    videoUrl: "",
    resumeFile: null as File | null,
  });

  const [locationInput, setLocationInput] = useState("");
  const [jobProfileInput, setJobProfileInput] = useState("");
  const [skillInput, setSkillInput] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [hasRecorded, setHasRecorded] = useState(false);
  const [skillDropdownOpen, setSkillDropdownOpen] = useState(false);
  const [validationErrors, setValidationErrors] = useState<string[]>([]);
  const [isUploadingResume, setIsUploadingResume] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [datePickerOpen, setDatePickerOpen] = useState(false);
  const [isSavingProfile, setIsSavingProfile] = useState(false);

  const predefinedLocations = [
    "Pune",
    "Hyderabad",
    "Nagpur",
    "Gurugram",
    "Banglore",
    "Mumbai",
    "Chennai",
    "Indore",
    "Gurgaon",
    "Mysore",
  ];

  const predefinedJobRoles = [
    "DevOps Engineer",
    "Cloud Engineer",
    "AWS Infrastructure Engineer",
    "Java Backend Engineer",
    "Software Engineer",
    "Frontend Engineer",
    "Junior Developer",
    "Linux Administrator",
    "Cloud Support Engineer",
    "Associate Engineer",
  ];

  const predefinedSkills = [
    'Linux Administration',
    'Linux Virtualization',
    'Networking Basics',
    'Internet Protocols',
    'Git',
    'CI/CD (GitHub Actions)',
    'Data Structures & Algorithms',
    'Bash Scripting',
    'Java',
    'Python',
    'NodeJs',
    'JavaScript',
    'HTML | CSS',
    'Bootstrap',
    'ReactJS',
    'Vite',
    'NextJS',
    'RESTful APIs',
    'Hibernate',
    'Maven & Gradel Build Tools',
    'Spring MVC',
    'Spring Framework',
    'SpringBoot',
    'System Design',
    'Relational Databases',
    'NoSQL Databases',
    'Cloud Computing (AWS)',
    'DevOps Skills',
    'Docker',
    'Infrastructure Automation (Terraform)',
    'Infrastructure Automation (AWS CDK)',
  ];

  const steps = [
    "Basic Information",
    "Personal Details",
    "Job Preferences",
    "Skills",
    "Video Introduction",
  ];

  const validateCurrentStep = () => {
    const errors: string[] = [];

    switch (currentStep) {
      case 0: // Basic Information
        if (!formData.fullName.trim()) errors.push("Full Name is required");
        if (!formData.currentCity.trim())
          errors.push("Current City is required");
        if (!formData.qualification)
          errors.push("Highest Education is required");
        if (!formData.graduationYear.trim())
          errors.push("Graduation Year is required");
        break;
      case 1: // Personal Details
        // Check if all date components are selected and not empty strings
        if (
          !formData.birthYear?.trim() ||
          !formData.birthMonth?.trim() ||
          !formData.birthDay?.trim()
        ) {
          errors.push("Complete Date of Birth is required");
        }
        if (!formData.gender) errors.push("Gender is required");
        if (!formData.email.trim()) errors.push("Email is required");
        break;
      case 2: // Job Preferences
        if (formData.locations.length === 0)
          errors.push("At least one location is required");
        if (formData.jobProfiles.length === 0)
          errors.push("Job profile is required");
        break;
      case 3: // Skills
        if (formData.skills.length === 0)
          errors.push("At least one skill is required");
        break;
      case 4: // Video Introduction & Resume
        // Video is optional, but resume is required
        if (!formData.resumeFile) errors.push("Resume upload is required");
        break;
    }

    setValidationErrors(errors);
    return errors.length === 0;
  };

  const handleNext = async () => {
    if (!validateCurrentStep()) {
      return;
    }

    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Final step - save profile to backend
      setIsSavingProfile(true);

      try {
        // Prepare payload for saveUserProfile API
        const profilePayload = {
          name: formData.fullName,
          "profile-pic": "", // Empty for now, can be added later
          gender:
            formData.gender === "male"
              ? "Male"
              : formData.gender === "female"
                ? "Female"
                : "Prefer not to say",
          dob: formData.dateOfBirth.toISOString().split("T")[0],
          education: {
            qualification: formData.qualification,
            stream: "Computer Science", // Default stream
            university: "University", // Default university
            graduationYear: formData.graduationYear,
          },
          jobLocations: formData.locations,
          email: formData.email,
          phone: localStorage.getItem("phone") || "",
          resume: "", // Will be populated after successful upload
          jobPreferences: formData.jobProfiles,
          languages: ["English"],
          skills: formData.skills,
          currentCity: formData.currentCity,
          "video-intr": formData.videoUrl || "",
          certifications: [],
          links: {
            github: "",
            linkedIn: "",
            other: "",
          },
        };

        // Call saveUserProfile API
        const response = await saveUserProfile(profilePayload);

        if (response.remote === "success") {
          // Store user profile in localStorage for local access
          const userProfile = {
            name: formData.fullName,
            currentCity: formData.currentCity,
            location: "India", // Default location
            email: formData.email,
            dob: formData.dateOfBirth.toISOString().split("T")[0],
            gender:
              formData.gender === "male"
                ? "Male"
                : formData.gender === "female"
                  ? "Female"
                  : "Prefer not to say",
            skills: formData.skills,
            education: {
              qualification: formData.qualification,
              stream: "Computer Science", // Default stream
              university: "University", // Default university
              graduationYear: formData.graduationYear,
            },
            certifications: [],
            languages: ["English"],
            resume: formData.resumeFile,
            jobPreferences: formData.jobProfiles,
            videoIntro: formData.videoUrl || null,
            locations: formData.locations,
            jobLocations: formData.locations,
          };

          localStorage.setItem("userProfile", JSON.stringify(userProfile));

          // Navigate to profile page
          navigate("/profile");
          onComplete();
        } else {
          // Handle API error
          setValidationErrors(["Failed to save profile. Please try again."]);
        }
      } catch (error) {
        console.error("Error saving profile:", error);
        setValidationErrors([
          "An error occurred while saving your profile. Please try again.",
        ]);
      } finally {
        setIsSavingProfile(false);
      }
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleInputChange = (field: string, value: any) => {
    // If updating birth date components, also update the main dateOfBirth field
    if (
      field === "birthYear" ||
      field === "birthMonth" ||
      field === "birthDay"
    ) {
      const updatedFormData = { ...formData, [field]: value };
      if (
        updatedFormData.birthYear &&
        updatedFormData.birthMonth &&
        updatedFormData.birthDay
      ) {
        const newDate = new Date(
          parseInt(updatedFormData.birthYear),
          parseInt(updatedFormData.birthMonth) - 1, // Month is 0-indexed
          parseInt(updatedFormData.birthDay),
        );
        setFormData({
          ...updatedFormData,
          dateOfBirth: newDate,
        });
      } else {
        setFormData(updatedFormData);
      }
    } else {
      setFormData({
        ...formData,
        [field]: value,
      });
    }

    // Clear validation errors when user makes changes
    if (validationErrors.length > 0) {
      setValidationErrors([]);
    }
  };

  const addItem = (
    field: string,
    value: string,
    inputSetter: React.Dispatch<React.SetStateAction<string>>,
  ) => {
    if (value.trim() !== "") {
      setFormData({
        ...formData,
        [field]: [
          ...(formData[field as keyof typeof formData] as string[]),
          value.trim(),
        ],
      });
      inputSetter("");
    }
  };

  const removeItem = (field: string, index: number) => {
    const newArray = [
      ...(formData[field as keyof typeof formData] as string[]),
    ];
    newArray.splice(index, 1);
    setFormData({
      ...formData,
      [field]: newArray,
    });
  };

  const toggleLocation = (location: string) => {
    const currentLocations = formData.locations;
    if (currentLocations.includes(location)) {
      setFormData({
        ...formData,
        locations: currentLocations.filter((loc) => loc !== location),
      });
    } else if (currentLocations.length < 2) {
      setFormData({
        ...formData,
        locations: [...currentLocations, location],
      });
    }

    // Clear validation errors when user makes changes
    if (validationErrors.length > 0) {
      setValidationErrors([]);
    }
  };

  const selectJobRole = (jobRole: string) => {
    setFormData({
      ...formData,
      jobProfiles: [jobRole],
    });

    // Clear validation errors when user makes changes
    if (validationErrors.length > 0) {
      setValidationErrors([]);
    }
  };

  const toggleSkill = (skill: string) => {
    const currentSkills = formData.skills;
    if (currentSkills.includes(skill)) {
      setFormData({
        ...formData,
        skills: currentSkills.filter((s) => s !== skill),
      });
    } else {
      setFormData({
        ...formData,
        skills: [...currentSkills, skill],
      });
    }

    // Clear validation errors when user makes changes
    if (validationErrors.length > 0) {
      setValidationErrors([]);
    }
  };

  const validateFileType = (file: File): boolean => {
    const allowedTypes = [
      "application/pdf",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "application/msword",
    ];
    const allowedExtensions = [".pdf", ".docx", ".doc"];

    const fileExtension = file.name
      .toLowerCase()
      .substring(file.name.lastIndexOf("."));

    return (
      allowedTypes.includes(file.type) ||
      allowedExtensions.includes(fileExtension)
    );
  };

  const uploadToS3 = async (
    file: File,
    uploadUrl: string,
  ): Promise<boolean> => {
    try {
      const response = await fetch(uploadUrl, {
        method: "PUT",
        body: file,
        headers: {
          "Content-Type": file.type,
        },
      });

      return response.ok;
    } catch (error) {
      console.error("Error uploading to S3:", error);
      return false;
    }
  };

  const handleResumeUpload = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Reset previous errors
    setUploadError(null);

    // Validate file type
    if (!validateFileType(file)) {
      setUploadError("Please select a valid PDF or DOCX file.");
      return;
    }

    // Validate file size (5MB limit)
    if (file.size > 5 * 1024 * 1024) {
      setUploadError("File size must be less than 5MB.");
      return;
    }

    setIsUploadingResume(true);

    try {
      // Get S3 upload URL
      const response = await getResumeUploadS3Url();

      if (response.remote === "success" && response.data?.upload_url) {
        // Upload file to S3 using the upload_url
        const uploadSuccess = await uploadToS3(file, response.data.upload_url);

        if (uploadSuccess) {
          // Update form data with the uploaded file
          setFormData({
            ...formData,
            resumeFile: file,
          });

          // Clear validation errors when user uploads resume
          if (validationErrors.length > 0) {
            setValidationErrors([]);
          }
        } else {
          setUploadError("Failed to upload resume. Please try again.");
        }
      } else {
        setUploadError(
          response.error?.errors ||
            "Failed to get upload URL. Please try again.",
        );
      }
    } catch (error) {
      console.error("Resume upload error:", error);
      setUploadError("An error occurred while uploading. Please try again.");
    } finally {
      setIsUploadingResume(false);
    }
  };

  const startRecording = () => {
    setIsRecording(true);
    // In a real implementation, this would access the user's camera and start recording
    setTimeout(() => {
      // Simulate a 30-second recording limit
      if (isRecording) {
        stopRecording();
      }
    }, 30000);
  };

  const stopRecording = () => {
    setIsRecording(false);
    setHasRecorded(true);
    // In a real implementation, this would stop recording and save the video
    setFormData({
      ...formData,
      videoUrl: "https://example.com/recorded-video.mp4", // Placeholder URL
    });
  };

  // Add useEffect to handle clicking outside dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      if (skillDropdownOpen && !target.closest('.skills-dropdown-container')) {
        setSkillDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [skillDropdownOpen]);

  const renderStepContent = () => {
    switch (currentStep) {
      case 0: // Personal Details - Name and Education
        return (
          <div className="space-y-6">
            <h2 className="section-header">
              Let's get started with your basic information
            </h2>

            <div className="field-group space-y-6">
              <div className="space-y-3">
                <Label htmlFor="fullName" className="field-label">
                  Full Name
                </Label>
                <Input
                  id="fullName"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={(e) =>
                    handleInputChange("fullName", e.target.value)
                  }
                  className="enhanced-input"
                />
              </div>

              <div className="space-y-3">
                <Label htmlFor="currentCity" className="field-label">
                  Current City
                </Label>
                <Select
                  value={formData.currentCity}
                  onValueChange={(value) =>
                    handleInputChange("currentCity", value)
                  }
                >
                  <SelectTrigger className="enhanced-input">
                    <SelectValue placeholder="Select your current city" />
                  </SelectTrigger>
                  <SelectContent className="max-h-60">
                    {predefinedLocations.map((city) => (
                      <SelectItem key={city} value={city}>
                        {city}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-4">
                <Label className="field-label">Highest Education</Label>
                <div className="flex flex-wrap gap-3">
                  {[
                    "Graduate",
                    "Post-Graduate",
                    "ITI",
                    "10th",
                    "12th",
                    "Diploma",
                  ].map((qualification) => (
                    <button
                      key={qualification}
                      type="button"
                      onClick={() =>
                        handleInputChange("qualification", qualification)
                      }
                      className={`option-button ${
                        formData.qualification === qualification
                          ? "selected"
                          : ""
                      }`}
                    >
                      {qualification}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <Label htmlFor="graduationYear" className="field-label">
                  Year In Which Highest Education Completed
                </Label>
                <Input
                  id="graduationYear"
                  placeholder="e.g., 2023"
                  value={formData.graduationYear}
                  onChange={(e) =>
                    handleInputChange("graduationYear", e.target.value)
                  }
                  className="enhanced-input"
                />
              </div>
            </div>
          </div>
        );

      case 1: // Personal Details
        return (
          <div className="space-y-4">
            <h2 className="section-header">Tell us more about yourself</h2>

            <div className="field-group space-y-6">
              <div className="space-y-3">
                <Label className="field-label">Date of Birth</Label>
                <Popover open={datePickerOpen} onOpenChange={setDatePickerOpen}>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={`w-full justify-start text-left font-normal enhanced-input ${
                        !formData.dateOfBirth ? "text-muted-foreground" : ""
                      }`}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {formData.dateOfBirth ? (
                        format(formData.dateOfBirth, "PPP")
                      ) : (
                        <span>Pick your date of birth</span>
                      )}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <div className="p-4 space-y-4">
                      {/* Year and Month Selection */}
                      <div className="flex space-x-2">
                        <Select
                          value={formData.birthYear}
                          onValueChange={(value) => {
                            handleInputChange("birthYear", value);
                            // Reset day if it doesn't exist in the new month/year
                            if (formData.birthMonth && formData.birthDay) {
                              const maxDays = getDaysInMonth(
                                parseInt(formData.birthMonth),
                                parseInt(value),
                              );
                              if (parseInt(formData.birthDay) > maxDays) {
                                handleInputChange("birthDay", "");
                              }
                            }
                          }}
                        >
                          <SelectTrigger className="w-[100px]">
                            <SelectValue placeholder="Year" />
                          </SelectTrigger>
                          <SelectContent>
                            {Array.from({ length: 50 }, (_, i) => {
                              const year = new Date().getFullYear() - 18 - i;
                              return (
                                <SelectItem key={year} value={year.toString()}>
                                  {year}
                                </SelectItem>
                              );
                            })}
                          </SelectContent>
                        </Select>

                        <Select
                          value={formData.birthMonth}
                          onValueChange={(value) => {
                            handleInputChange("birthMonth", value);
                            // Reset day if it doesn't exist in the new month
                            if (formData.birthYear && formData.birthDay) {
                              const maxDays = getDaysInMonth(
                                parseInt(value),
                                parseInt(formData.birthYear),
                              );
                              if (parseInt(formData.birthDay) > maxDays) {
                                handleInputChange("birthDay", "");
                              }
                            }
                          }}
                          disabled={!formData.birthYear}
                        >
                          <SelectTrigger className="w-[120px]">
                            <SelectValue placeholder="Month" />
                          </SelectTrigger>
                          <SelectContent>
                            {[
                              { value: "1", label: "Jan" },
                              { value: "2", label: "Feb" },
                              { value: "3", label: "Mar" },
                              { value: "4", label: "Apr" },
                              { value: "5", label: "May" },
                              { value: "6", label: "Jun" },
                              { value: "7", label: "Jul" },
                              { value: "8", label: "Aug" },
                              { value: "9", label: "Sep" },
                              { value: "10", label: "Oct" },
                              { value: "11", label: "Nov" },
                              { value: "12", label: "Dec" },
                            ].map((month) => (
                              <SelectItem key={month.value} value={month.value}>
                                {month.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      {/* Calendar-style Day Selection */}
                      {formData.birthYear && formData.birthMonth && (
                        <div className="space-y-3">
                          <div className="text-sm font-medium text-center text-muted-foreground">
                            Select Day
                          </div>

                          {/* Day Headers */}
                          <div className="grid grid-cols-7 gap-1 text-center">
                            {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map(
                              (day) => (
                                <div
                                  key={day}
                                  className="h-8 w-8 text-xs font-medium text-muted-foreground flex items-center justify-center"
                                >
                                  {day}
                                </div>
                              ),
                            )}
                          </div>

                          {/* Calendar Grid */}
                          <div className="grid grid-cols-7 gap-1">
                            {(() => {
                              const year = parseInt(formData.birthYear);
                              const month = parseInt(formData.birthMonth);
                              const firstDay = new Date(
                                year,
                                month - 1,
                                1,
                              ).getDay();
                              const daysInMonth = getDaysInMonth(month, year);
                              const totalCells =
                                Math.ceil((firstDay + daysInMonth) / 7) * 7;

                              return Array.from(
                                { length: totalCells },
                                (_, i) => {
                                  const dayNumber = i - firstDay + 1;
                                  const isValidDay =
                                    dayNumber > 0 && dayNumber <= daysInMonth;
                                  const isSelected =
                                    formData.birthDay === dayNumber.toString();

                                  if (!isValidDay) {
                                    return <div key={i} className="h-8 w-8" />;
                                  }

                                  return (
                                    <button
                                      key={i}
                                      type="button"
                                      onClick={() => {
                                        // Update all date fields at once
                                        const newDate = new Date(
                                          year,
                                          month - 1,
                                          dayNumber,
                                        );
                                        setFormData({
                                          ...formData,
                                          birthDay: dayNumber.toString(),
                                          dateOfBirth: newDate,
                                        });
                                        // Clear validation errors
                                        if (validationErrors.length > 0) {
                                          setValidationErrors([]);
                                        }
                                        // Auto-close the date picker when all values are selected
                                        setDatePickerOpen(false);
                                      }}
                                      className={`
                                      h-8 w-8 rounded-md text-sm font-medium transition-all duration-200
                                      hover:bg-accent hover:text-accent-foreground hover:scale-105
                                      focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-1
                                      ${
                                        isSelected
                                          ? "bg-primary text-primary-foreground shadow-md scale-105"
                                          : "bg-background text-foreground hover:bg-muted"
                                      }
                                    `}
                                    >
                                      {dayNumber}
                                    </button>
                                  );
                                },
                              );
                            })()}
                          </div>
                        </div>
                      )}

                      {!formData.birthYear || !formData.birthMonth ? (
                        <div className="text-center text-sm text-muted-foreground py-8">
                          Please select year and month first
                        </div>
                      ) : null}
                    </div>
                  </PopoverContent>
                </Popover>

                {formData.dateOfBirth && (
                  <div className="text-sm text-muted-foreground mt-2 p-3 bg-muted/50 rounded-lg border">
                    <div className="flex items-center space-x-2">
                      <CalendarIcon className="h-4 w-4" />
                      <span>
                        Selected:{" "}
                        {format(formData.dateOfBirth, "EEEE, MMMM do, yyyy")}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              <div className="space-y-3">
                <Label className="field-label">Gender</Label>
                <RadioGroup
                  value={formData.gender}
                  onValueChange={(value) => handleInputChange("gender", value)}
                  className="flex flex-col space-y-3"
                >
                  <div
                    className="flex items-center space-x-3 p-3 rounded-lg border border-slate-200 hover:border-blue-300 transition-colors cursor-pointer"
                    onClick={() => handleInputChange("gender", "male")}
                  >
                    <RadioGroupItem value="male" id="male" />
                    <Label
                      htmlFor="male"
                      className="font-medium cursor-pointer flex-1"
                    >
                      Male
                    </Label>
                  </div>
                  <div
                    className="flex items-center space-x-3 p-3 rounded-lg border border-slate-200 hover:border-blue-300 transition-colors cursor-pointer"
                    onClick={() => handleInputChange("gender", "female")}
                  >
                    <RadioGroupItem value="female" id="female" />
                    <Label
                      htmlFor="female"
                      className="font-medium cursor-pointer flex-1"
                    >
                      Female
                    </Label>
                  </div>
                  <div
                    className="flex items-center space-x-3 p-3 rounded-lg border border-slate-200 hover:border-blue-300 transition-colors cursor-pointer"
                    onClick={() =>
                      handleInputChange("gender", "prefer-not-to-say")
                    }
                  >
                    <RadioGroupItem
                      value="prefer-not-to-say"
                      id="prefer-not-to-say"
                    />
                    <Label
                      htmlFor="prefer-not-to-say"
                      className="font-medium cursor-pointer flex-1"
                    >
                      Prefer not to say
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="space-y-3">
                <Label htmlFor="email" className="field-label">
                  Primary Email Address
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email address"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  className="enhanced-input"
                />
              </div>
            </div>
          </div>
        );

      case 2: // Job Preferences
        return (
          <div className="space-y-6">
            <h2 className="section-header">
              Where do you see yourself working?
            </h2>

            <div className="field-group space-y-6">
              <div className="space-y-4">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-1 h-8 bg-blue-500 rounded-full"></div>
                  <Label className="field-label text-lg font-semibold text-blue-700">
                    Preferred Job Location(s) - Select up to 2
                  </Label>
                </div>
                <div className="flex flex-wrap gap-3">
                  {predefinedLocations.map((location) => (
                    <button
                      key={location}
                      type="button"
                      onClick={() => toggleLocation(location)}
                      disabled={
                        !formData.locations.includes(location) &&
                        formData.locations.length >= 2
                      }
                      className={`option-button ${
                        formData.locations.includes(location) ? "selected" : ""
                      } ${!formData.locations.includes(location) && formData.locations.length >= 2 ? "opacity-50 cursor-not-allowed" : ""}`}
                    >
                      {location}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-1 h-8 bg-green-500 rounded-full"></div>
                  <Label className="field-label text-lg font-semibold text-green-700">
                    Preferred Job Profile - Select one
                  </Label>
                </div>
                <div className="flex flex-wrap gap-3">
                  {predefinedJobRoles.map((jobRole) => (
                    <button
                      key={jobRole}
                      type="button"
                      onClick={() => selectJobRole(jobRole)}
                      className={`option-button ${
                        formData.jobProfiles.includes(jobRole) ? "selected" : ""
                      }`}
                    >
                      {jobRole}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      case 3: // Skills
        return (
          <div className="space-y-4">
            <h2 className="section-header">Showcase your technical skills</h2>

            <div className="field-group space-y-4">
              <div className="space-y-3">
                <Label className="field-label">Skills - Select multiple</Label>
                <div className="relative skills-dropdown-container">
                  <div className="relative">
                    <Input
                      placeholder="Search and select skills..."
                      className="enhanced-input h-12 pr-10 bg-white border-gray-300 hover:border-blue-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                      value={skillInput}
                      onChange={(e) => setSkillInput(e.target.value)}
                      onFocus={() => setSkillDropdownOpen(true)}
                    />
                    <ChevronDown 
                      className={`absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 transition-transform ${skillDropdownOpen ? 'rotate-180' : ''}`}
                      onClick={() => setSkillDropdownOpen(!skillDropdownOpen)}
                    />
                  </div>

                  {skillDropdownOpen && (
                    <div className="absolute top-full left-0 right-0 z-50 mt-1 bg-white border border-gray-200 rounded-md shadow-lg">
                      {/* Skills list with more height */}
                      <div className="max-h-60 overflow-y-auto">
                        {predefinedSkills
                          .filter(skill => 
                            skill.toLowerCase().includes(skillInput.toLowerCase())
                          )
                          .map((skill) => (
                          <div
                            key={skill}
                            className="flex items-center space-x-3 px-3 py-3 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0"
                            onClick={() => toggleSkill(skill)}
                          >
                            <Checkbox
                              id={skill}
                              checked={formData.skills.includes(skill)}
                              onChange={() => {}} // Handled by onClick above
                              className="border-2 border-gray-300 data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600"
                            />
                            <Label
                              htmlFor={skill}
                              className="flex-1 cursor-pointer text-sm font-normal text-gray-700"
                            >
                              {skill}
                            </Label>
                          </div>
                        ))}
                        
                        {predefinedSkills.filter(skill => 
                          skill.toLowerCase().includes(skillInput.toLowerCase())
                        ).length === 0 && (
                          <div className="px-3 py-4 text-center text-gray-500 text-sm">
                            No skills found matching "{skillInput}"
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {formData.skills.length > 0 && (
                  <div className="mt-4 p-4 bg-slate-50 rounded-lg border border-slate-200">
                    <span className="text-sm font-medium text-slate-700 mb-3 block">
                      Selected Skills:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {formData.skills.map((skill, index) => (
                        <Badge
                          key={index}
                          variant="secondary"
                          className="px-3 py-1 bg-blue-100 text-blue-800 hover:bg-blue-200"
                        >
                          {skill}
                          <button
                            className="ml-2 text-xs hover:text-red-600 font-bold"
                            onClick={() => toggleSkill(skill)}
                          >
                            ×
                          </button>
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        );

      case 4: // Video Introduction & Resume Upload
        return (
          <div className="space-y-6">
            <h2 className="section-header">Complete your profile</h2>

            <div className="field-group space-y-6">
              {/* Resume Upload - Required */}
              <div className="space-y-4">
                <Label className="field-label">Upload Resume *</Label>
                <Card className="bg-muted/50">
                  <CardContent className="flex flex-col items-center justify-center p-6">
                    {!formData.resumeFile ? (
                      <div className="flex flex-col items-center space-y-4">
                        <div className="rounded-full bg-primary/10 p-6">
                          {isUploadingResume ? (
                            <Loader2 className="h-12 w-12 text-primary animate-spin" />
                          ) : (
                            <Upload className="h-12 w-12 text-primary" />
                          )}
                        </div>
                        <div className="text-center">
                          <p className="font-medium">
                            {isUploadingResume
                              ? "Uploading resume..."
                              : "Upload your resume"}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            PDF, DOC, or DOCX format (Max 5MB)
                          </p>
                        </div>
                        <div className="relative">
                          <input
                            type="file"
                            accept=".pdf,.doc,.docx"
                            onChange={handleResumeUpload}
                            disabled={isUploadingResume}
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed"
                          />
                          <Button disabled={isUploadingResume}>
                            {isUploadingResume ? "Uploading..." : "Choose File"}
                          </Button>
                        </div>
                        {uploadError && (
                          <div className="text-sm text-red-600 text-center mt-2">
                            {uploadError}
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="flex flex-col items-center space-y-4 w-full">
                        <div className="flex items-center space-x-3">
                          <FileText className="h-8 w-8 text-primary" />
                          <div>
                            <p className="font-medium">
                              {formData.resumeFile.name}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {(formData.resumeFile.size / 1024 / 1024).toFixed(
                                2,
                              )}{" "}
                              MB
                            </p>
                          </div>
                          <CheckIcon className="h-5 w-5 text-green-600" />
                        </div>
                        <div className="relative">
                          <input
                            type="file"
                            accept=".pdf,.doc,.docx"
                            onChange={handleResumeUpload}
                            disabled={isUploadingResume}
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed"
                          />
                          <Button
                            variant="outline"
                            disabled={isUploadingResume}
                          >
                            {isUploadingResume
                              ? "Uploading..."
                              : "Replace File"}
                          </Button>
                        </div>
                        {uploadError && (
                          <div className="text-sm text-red-600 text-center mt-2">
                            {uploadError}
                          </div>
                        )}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>

              {/* Video Introduction - Optional */}
              <div className="space-y-4">
                <Label className="field-label">
                  Video Introduction (Optional)
                </Label>
                <p className="text-sm text-muted-foreground">
                  Record a short video (max 30 seconds) to say hello and give a
                  brief introduction.
                </p>
                <Card className="bg-muted/50">
                  <CardContent className="flex flex-col items-center justify-center p-6">
                    {!hasRecorded ? (
                      <div className="flex flex-col items-center space-y-4">
                        <div className="rounded-full bg-primary/10 p-6">
                          <Video className="h-12 w-12 text-primary" />
                        </div>
                        <div className="text-center">
                          <p className="font-medium">
                            Ready to record your introduction
                          </p>
                          <p className="text-sm text-muted-foreground">
                            Maximum duration: 30 seconds
                          </p>
                        </div>
                        {isRecording ? (
                          <div className="flex items-center space-x-2">
                            <div className="animate-pulse h-3 w-3 rounded-full bg-red-500"></div>
                            <span className="text-sm font-medium">
                              Recording...
                            </span>
                            <Button
                              variant="destructive"
                              onClick={stopRecording}
                            >
                              Stop
                            </Button>
                          </div>
                        ) : (
                          <Button onClick={startRecording}>
                            Start Recording
                          </Button>
                        )}
                      </div>
                    ) : (
                      <div className="flex flex-col items-center space-y-4 w-full">
                        <div className="w-full aspect-video bg-black/10 rounded-md flex items-center justify-center">
                          <div className="text-center">
                            <CheckIcon className="h-12 w-12 text-primary mx-auto mb-2" />
                            <p className="font-medium">
                              Video recorded successfully!
                            </p>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <Button
                            variant="outline"
                            onClick={() => setHasRecorded(false)}
                          >
                            Record Again
                          </Button>
                          <Button onClick={() => {}}>Preview</Button>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="bg-background min-h-screen flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-3xl bg-card rounded-xl shadow-lg overflow-hidden">
        {/* Progress Bar */}
        <div className="bg-muted p-4">
          <div className="flex justify-between mb-2">
            {steps.map((step, index) => (
              <div
                key={index}
                className={`text-xs font-medium ${index <= currentStep ? "text-primary" : "text-muted-foreground"}`}
              >
                Step {index + 1}
              </div>
            ))}
          </div>
          <div className="w-full bg-muted-foreground/20 h-2 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-primary"
              initial={{ width: "0%" }}
              animate={{
                width: `${((currentStep + 1) / steps.length) * 100}%`,
              }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>

        {/* Step Content */}
        <div className="p-6">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {renderStepContent()}

            {/* Validation Errors */}
            {validationErrors.length > 0 && (
              <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-md">
                <div className="text-sm text-red-600">
                  <p className="font-medium mb-1">
                    Please fix the following errors:
                  </p>
                  <ul className="list-disc list-inside space-y-1">
                    {validationErrors.map((error, index) => (
                      <li key={index}>{error}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </motion.div>
        </div>

        {/* Navigation Buttons */}
        <div className="p-6 bg-muted/30 flex justify-between">
          <Button
            variant="outline"
            onClick={handleBack}
            disabled={currentStep === 0}
          >
            <ChevronLeft className="mr-2 h-4 w-4" />
            Back
          </Button>

          <Button onClick={handleNext} disabled={isSavingProfile}>
            {isSavingProfile ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Saving Profile...
              </>
            ) : currentStep === steps.length - 1 ? (
              "Finish & Create Profile"
            ) : (
              "Next"
            )}
            {currentStep !== steps.length - 1 && !isSavingProfile && (
              <ChevronRight className="ml-2 h-4 w-4" />
            )}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default OnboardingFlow;