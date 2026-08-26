const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export const registerUser = async (userData: {
  fullName: string;
  email: string;
  password: string;
  role: string;
}) => {
  const response = await fetch(`${API_BASE_URL}/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(userData),
  });

  return response.json();
};

export const loginUser = async (userData: {
  email: string;
  password: string;
}) => {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(userData),
  });

  return response.json();
};

export const getProfile = async (token: string) => {
  const response = await fetch(`${API_BASE_URL}/users/profile`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.json();
};

export const getAllJobs = async () => {
  const response = await fetch(`${API_BASE_URL}/jobs`, {
    method: "GET",
  });

  return response.json();
};

export const getJobById = async (jobId: string) => {
  const response = await fetch(`${API_BASE_URL}/jobs/${jobId}`, {
    method: "GET",
  });

  return response.json();
};

export const getMyJobs = async (token: string) => {
  const response = await fetch(`${API_BASE_URL}/jobs/my-jobs`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.json();
};

export const createJob = async (
  token: string,
  jobData: {
    title: string;
    description: string;
    budget: number;
    category: string;
    deadline: string;
    skillsRequired?: string;
    experienceLevel?: string;
  },
) => {
  const response = await fetch(`${API_BASE_URL}/jobs`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(jobData),
  });

  return response.json();
};

export const createProposal = async (
  token: string,
  proposalData: {
    jobId: string;
    coverLetter: string;
    bidAmount: number;
    deliveryTime: number;
  },
) => {
  const response = await fetch(`${API_BASE_URL}/proposals`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(proposalData),
  });

  return response.json();
};

export const getMyProposals = async (token: string) => {
  const response = await fetch(`${API_BASE_URL}/proposals/my-proposals`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.json();
};

export const getJobProposals = async (token: string, jobId: string) => {
  const response = await fetch(`${API_BASE_URL}/proposals/job/${jobId}`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.json();
};

export const acceptProposal = async (token: string, proposalId: string) => {
  const response = await fetch(
    `${API_BASE_URL}/proposals/${proposalId}/accept`,
    {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );

  return response.json();
};

export const rejectProposal = async (token: string, proposalId: string) => {
  const response = await fetch(
    `${API_BASE_URL}/proposals/${proposalId}/reject`,
    {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );

  return response.json();
};

export const getMyContracts = async (token: string) => {
  const response = await fetch(`${API_BASE_URL}/contracts`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.json();
};

export const getContractById = async (token: string, id: string) => {
  const response = await fetch(`${API_BASE_URL}/contracts/${id}`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.json();
};

export const getConversations = async (token: string) => {
  const response = await fetch(`${API_BASE_URL}/messages`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.json();
};

export const getMessagesWithUser = async (
  token: string,
  otherUserId: string,
) => {
  const response = await fetch(`${API_BASE_URL}/messages/${otherUserId}`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.json();
};

export const sendMessage = async (
  token: string,
  messageData: {
    receiverId: string;
    content: string;
  },
) => {
  const response = await fetch(`${API_BASE_URL}/messages`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(messageData),
  });

  return response.json();
};

export const getMyFreelancerProfile = async (token: string) => {
  const response = await fetch(`${API_BASE_URL}/freelancer-profile/me`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.json();
};

export const updateMyFreelancerProfile = async (
  token: string,
  profileData: {
    professionalTitle?: string;
    bio?: string;
    skills?: string;
    hourlyRate?: number | string;
    yearsOfExperience?: number | string;
    location?: string;
    phoneNumber?: string;
    profileImage?: string;
    availability?: boolean;
    preferredCategory?: string;
    cvUrl?: string;
    nationalIdUrl?: string;
  },
) => {
  const response = await fetch(`${API_BASE_URL}/freelancer-profile/me`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(profileData),
  });

  return response.json();
};

export const submitFreelancerVerification = async (token: string) => {
  const response = await fetch(
    `${API_BASE_URL}/freelancer-profile/me/submit-verification`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );

  return response.json();
};

export const addPortfolioItem = async (
  token: string,
  portfolioData: {
    title: string;
    description?: string;
    projectUrl?: string;
    imageUrl?: string;
  },
) => {
  const response = await fetch(
    `${API_BASE_URL}/freelancer-profile/me/portfolio`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(portfolioData),
    },
  );

  return response.json();
};

export const addEducation = async (
  token: string,
  educationData: {
    institution: string;
    qualification: string;
    fieldOfStudy?: string;
    startYear?: number | string;
    endYear?: number | string;
  },
) => {
  const response = await fetch(
    `${API_BASE_URL}/freelancer-profile/me/education`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(educationData),
    },
  );

  return response.json();
};

export const addCertification = async (
  token: string,
  certificationData: {
    name: string;
    issuer?: string;
    issueYear?: number | string;
    credentialUrl?: string;
  },
) => {
  const response = await fetch(
    `${API_BASE_URL}/freelancer-profile/me/certifications`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(certificationData),
    },
  );

  return response.json();
};

export const getPendingFreelancerVerifications = async (token: string) => {
  const response = await fetch(`${API_BASE_URL}/admin/verifications/pending`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.json();
};

export const getFreelancerVerificationById = async (
  token: string,
  id: string,
) => {
  const response = await fetch(`${API_BASE_URL}/admin/verifications/${id}`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.json();
};

export const approveFreelancerVerification = async (
  token: string,
  id: string,
) => {
  const response = await fetch(
    `${API_BASE_URL}/admin/verifications/${id}/approve`,
    {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );

  return response.json();
};

export const rejectFreelancerVerification = async (
  token: string,
  id: string,
  notes: string,
) => {
  const response = await fetch(
    `${API_BASE_URL}/admin/verifications/${id}/reject`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ notes }),
    },
  );

  return response.json();
};

export const getAdminUsers = async (token: string) => {
  const response = await fetch(`${API_BASE_URL}/admin/users`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.json();
};

export const updateAdminUserStatus = async (
  token: string,
  userId: string,
  status: "ACTIVE" | "SUSPENDED" | "BANNED",
) => {
  const response = await fetch(`${API_BASE_URL}/admin/users/${userId}/status`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ status }),
  });

  return response.json();
};

export const getAdminJobs = async (token: string) => {
  const response = await fetch(`${API_BASE_URL}/admin/jobs`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.json();
};

export const getAdminContracts = async (token: string) => {
  const response = await fetch(`${API_BASE_URL}/admin/contracts`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.json();
};

export const getHomePageData = async () => {
  const response = await fetch(`${API_BASE_URL}/public/home`, {
    method: "GET",
  });

  return response.json();
};

export const getPublicFreelancers = async (params?: {
  q?: string;
  category?: string;
}) => {
  const searchParams = new URLSearchParams();

  if (params?.q) searchParams.set("q", params.q);
  if (params?.category) searchParams.set("category", params.category);

  const queryString = searchParams.toString();
  const url = `${API_BASE_URL}/public/freelancers${
    queryString ? `?${queryString}` : ""
  }`;

  const response = await fetch(url, {
    method: "GET",
  });

  return response.json();
};

export const getSubscriptionPlans = async () => {
  const response = await fetch(`${API_BASE_URL}/subscriptions/plans`);
  return response.json();
};

export const getMySubscription = async (token: string) => {
  const response = await fetch(`${API_BASE_URL}/subscriptions/me`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.json();
};

export const createSubscriptionCheckout = async (
  token: string,
  plan: string,
) => {
  const response = await fetch(`${API_BASE_URL}/subscriptions/checkout`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ plan }),
  });
  return response.json();
};

export const getAdminSubscriptions = async (token: string) => {
  const response = await fetch(`${API_BASE_URL}/subscriptions/admin/all`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.json();
};
