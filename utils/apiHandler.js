import toast from "react-hot-toast";

export const safeApiCall = async (apiFn, options = {}) => {
    const {
        successMessage,
        errorMessage,
        onSuccess,
        onError,
        showSuccess = true,
    } = options;

    try {
        const res = await apiFn();

        // ✅ success handle
        if (res?.data?.success !== false) {
            if (successMessage && showSuccess) {
                toast.success(successMessage);
            }

            onSuccess?.(res);
            return res;
        } else {
            throw new Error(res?.data?.message || "Something went wrong");
        }

    } catch (err) {
        console.error("🔥 API ERROR:", err);

        // 🔥 backend error extract (smart)
        const backendError =
            err?.response?.data?.errors?.[0] ||
            err?.response?.data?.message ||
            err?.message;

        // 🔥 FK constraint special case
        if (backendError?.toLowerCase().includes("constraint")) {
            toast.error("Operation failed ❌ (Related data exists)");
        } else {
            toast.error(
                backendError || errorMessage || "Something went wrong ❌"
            );
        }

        onError?.(err);

        return null; // ❗ app crash nahi hoga
    }
};