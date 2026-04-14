import Cookies from "js-cookie";
import toast from "react-hot-toast";

const getAuthToken = () => {
  return Cookies.get("token") || localStorage.getItem("token") || "";
};

const buildFileURL = (filePath) => {
  const base = process.env.NEXT_PUBLIC_API_IMAGE_URL || "";
  return `${base.replace(/\/$/, "")}/${filePath.replace(/^\//, "")}`;
};

export const secureViewFile = async (filePath) => {
  try {
    if (!filePath) return toast.error("Invalid file");

    const token = getAuthToken();
    if (!token) return toast.error("Authentication expired");

    const url = buildFileURL(filePath);

    const response = await fetch(url, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "*/*",
      },
      credentials: "include",
    });

    if (!response.ok) {
      return toast.error(`Failed to view file (${response.status})`);
    }
    const contentType =
      response.headers.get("Content-Type") || "application/octet-stream";
    const blob = await response.blob();
    const safeBlob = new Blob([blob], { type: contentType });
    const viewURL = URL.createObjectURL(safeBlob);
    const newTab = window.open("about:blank", "_blank");
    if (newTab) newTab.location.href = viewURL;

    return true;
  } catch (err) {
    console.error("Secure view error:", err);
    toast.error("Unable to view file");
  }
};

export const secureDownloadFile = async (filePath, fileName = "file") => {
  try {
    if (!filePath) return toast.error("Invalid file");

    const token = getAuthToken();
    if (!token) return toast.error("Authentication expired");

    const url = buildFileURL(filePath);

    const response = await fetch(url, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "*/*",
      },
      credentials: "include",
    });

    if (!response.ok) {
      return toast.error(`Download failed (${response.status})`);
    }

    const blob = await response.blob();
    const downloadURL = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.style.display = "none";
    a.href = downloadURL;
    a.download = sanitizeFileName(fileName);
    document.body.appendChild(a);
    a.click();
    a.remove();

    setTimeout(() => URL.revokeObjectURL(downloadURL), 5000);
  } catch (err) {
    console.error("Secure download error:", err);
    toast.error("Unable to download file");
  }
};

const sanitizeFileName = (name) => {
  return name.replace(/[<>:"/\\|?*]+/g, "_").trim();
};
